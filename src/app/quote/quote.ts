import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuoteService } from '../services/quote';
import { Quote } from '../../interfaces/quote';
import { ActivatedRoute } from '@angular/router';
import { delay } from 'rxjs';

@Component({
  selector: 'app-quotes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quote.html',
})
export class QuotesComponent implements OnInit {
  private quoteService = inject(QuoteService);
  private fb = inject(FormBuilder);
  
  constructor(private activadeRoute: ActivatedRoute){}

  quotesList = signal<Quote[]>([]);
  isLoading = signal(false);

  selectedQuoteId = signal<Number | null>(null);
  isQuoteIdVisibleWithUrl = signal(false);
  selectedQuoteFromUrl = signal<Quote | null>(null);

  ngOnInit() {
    this.fetchQuotes();
    this.activadeRoute.queryParamMap
    .pipe(delay(2000))
    .subscribe((params) =>{
      const id = params.get('quoteID');
      if(id){
        const match = this.quotesList().find(q => q.id.toString() === id);
        this.selectedQuoteFromUrl.set(match ? match : null);
        this.isQuoteIdVisibleWithUrl.set(true);
      }
      else{
        this.isQuoteIdVisibleWithUrl.set(false);
      }
    })
  }

  fetchQuotes() {
    this.isLoading.set(true);
    this.quoteService.getQuotes().pipe(delay(1000)).subscribe({
      next: (res) => {
        this.quotesList.set(res.quotes);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Fetch Error:', err);
        this.isLoading.set(false);
      }
    });
  }
  newQuoteFormVisible = signal(false);
  newQuoteForm() {
    if (!this.newQuoteFormVisible()) {
      this.newQuoteFormVisible.set(true);
    } else {
      this.newQuoteFormVisible.set(false)
    }
  }





  /////////////////////////
  //add new quote post api
  editingQuoteId = signal<number | null>(null);

  QuoteFormGroup = this.fb.group({
    quote: ['', Validators.required],
    author: ['', Validators.required]
  })

  onAddNewQuoteForm(data: any) {
    this.quoteService.addQuote(data).subscribe({
      next: (data) => {
        alert("data added successfully" + data)
        this.QuoteFormGroup.reset()
        this.newQuoteFormVisible.set(false);
        this.fetchQuotes();
      },
      error: (error) => {
        console.error("error message : " + error.error.message)
      }
    })
  }
  onDeleteQuote(id: number) {
    this.quoteService.deleteQuote(id).subscribe({
      next: (data) => {
        alert("data deleted successfully" + data)
        this.fetchQuotes();
      },
      error: (error) => {
        console.error("error message : " + error.error.message)
      }
    })
  }

  updateQuoteForm = this.fb.group({
    quote: ['', Validators.required],
    author: ['', Validators.required]
  })
  editQuoteFormVisible = signal(false);
  onEditQuote(quote: Quote) {
    if (!quote) return;
    this.editingQuoteId.set(quote.id)
    this.editQuoteFormVisible.set(true);

    this.updateQuoteForm.patchValue({
      quote: quote.quote,
      author: quote.author
    })
  }
  onUpdateSubmit() {
    const id = this.editingQuoteId();
    const data = this.updateQuoteForm.getRawValue();

    console.log(`Simulating PUT request to /quotes/${id}`, data);
    alert(`CLIENT-SIDE UPDATE: Quote #${id} updated locally!\nNew Author: ${data.author}`);

    this.editingQuoteId.set(null);
    this.updateQuoteForm.reset();
    this.editQuoteFormVisible.set(false);
    this.fetchQuotes();
  }
  onCancleButton(){
    this.editingQuoteId.set(null);
    this.updateQuoteForm.reset();
    this.editQuoteFormVisible.set(false);
    // this is ok
  }
}