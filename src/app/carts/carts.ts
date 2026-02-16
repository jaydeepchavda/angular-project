import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cart } from '../services/cart';
import { recipeService } from '../services/recipe';
import { Recipe } from '../../interfaces/recipe';
import { CartProduct, updateProduct } from '../../interfaces/carts';
@Component({
  selector: 'app-carts',
  imports: [ReactiveFormsModule],
  templateUrl: './carts.html',
  styleUrl: './carts.css',
})
export class Carts {

  private fb = inject(FormBuilder);
  private cartService = inject(Cart);
  private recipeService = inject(recipeService)


  isDataLoaded = signal(false);
  isCustomFieldsVisible = false;
  isCategorySelected = signal(false);

  cartData = signal<any>(null);

  form = this.fb.group({
    cartId: ['', Validators.required],
    category: [''],
    isConfirmed: [false],
    adminNote: ['']
  })
  onFetchCart() {
    const cartId = this.form.get('cartId')?.value
    console.log("cartId is:" + cartId);
    if (cartId) {
      this.cartService.getCart(cartId).subscribe((data) => {
        console.log(data);
        this.cartData.set(data)
        this.isDataLoaded.set(true)
      })
    }
    if (!cartId) {
      this.isDataLoaded.set(false)
    }
  }

  onCategoryChange() {
    const selectedValue = this.form.get('category')?.value
    if (selectedValue) {
      this.isCategorySelected.set(true)
      if (this.isCategorySelected()) {
        console.log("category changes")
      }
    } else {
      this.isCategorySelected.set(false)
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const finalReport = {
        cartDetails: this.cartData(),
        userInputs: this.form.value,
        submittedAt: new Date()
      };

      console.log("--- FINAL SUBMISSION DATA ---");
      console.log(finalReport);

      alert("Data logged to console successfully!");
    } else {
      alert("Please fill out the required fields first.");
    }
  }


  ///////////////////////////////////////////// recipe form 



  recipes = signal<Recipe[]>([]);
  selectedRecipe = signal<Recipe | null>(null);


  recipeForm = this.fb.group({
    recipeName: ['']
  })

  ngOnInit() {
    this.recipeService.getAllRecipes().subscribe((res) => {
      this.recipes.set(res.recipes);
      console.log(this.recipes());
    })
    this.getProducts()
  }

  onRecipeSelect() {
    const selectedRecipe = this.recipeForm.get('recipeName')?.value
    const found = this.recipes().find(r => r.name === selectedRecipe)
    this.selectedRecipe.set(found || null)
    console.log(this.selectedRecipe())
  }


  /////////////////////////////////////// product api calls
  productList = signal<CartProduct[]>([]);
  selectedProduct = signal<CartProduct | null>(null);
  productFormVisible = signal(false)


  productDetailsForm = this.fb.group({
    id: [''],
    title: [''],
    description: [''],
    price: [''],
    category: [''],
    image: ['']
  })


  addProductVisible() {
    if (this.productFormVisible() === false) {
      this.productFormVisible.set(true)
    }
    else {
      this.productFormVisible.set(false)
    }
  }

  getProducts() {
    this.cartService.getProduct().subscribe((data) => {
      this.productList.set(data.products)
    })
  }

  onProductSelectChange() {
    const strId = this.productDetailsForm.get('id')?.value;

    const selectedValue = Number(strId);
    const found = this.productList().find(r => r.id === selectedValue)
    this.selectedProduct.set(found || null)
    // console.log(this.selectedProduct())
  }

  addProductForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required,],
    price: ['', Validators.required, Validators.maxLength(6), Validators.minLength(2)],
    category: ['', Validators.required]
  })


  addProductFormPost(value: any) {
    this.cartService.addProducts(value).subscribe((data) => {
      console.log("data sent seccessfully to server", data)
      alert(`Success! Product "${data.title}" `);
      this.productFormVisible.set(false)
      // this.getProducts()
      this.productDetailsForm.reset();
    })
  }
  ////////////////////////update product
  editingProductId = signal<number | null>(null);


  updateProductForm = this.fb.group({
    id: [0, Validators.required],
    title: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    category: ['', Validators.required]
  })

  patchEditForm(product: updateProduct) {
    if (!product) return;
    this.editingProductId.set(product.id)
    this.updateProductForm.patchValue({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category
    })
  }

  onUpdateSubmit() {
    const id = this.editingProductId();
    if (this.updateProductForm.valid && id) {
      const formValue = this.updateProductForm.getRawValue();
      const updateData = {
        title: formValue.title,
        description: formValue.description,
        price: formValue.price,
        category: formValue.category
      };

      this.cartService.updateProduct(id, updateData as any).subscribe((data) => {
        console.log('product update seccussfully', updateData)
        alert(`Product ${data.id} update successfully!`)
        this.editingProductId.set(null)
        this.updateProductForm.reset()
        this.getProducts()
      })
    }
  }
  ///////////////////////////////// delete api
  onDeleteProduct(id: number) {
    const confirm = window.confirm("Are you sure you want to delete this product?")
    if (confirm) {
      this.cartService.deleteProduct(id)
      alert(`Product with id : ${id} deleted successfully!`)
    }
  }

  
}
