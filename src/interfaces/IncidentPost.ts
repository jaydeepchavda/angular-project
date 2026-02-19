export interface incidentPost{
    id: number;
    title:string;
    body:string;
    tags:string[];
    reactions:{
        likes:number;
        dislikes: number;
    };
    views: number;
    userId:number;
}

export interface incidentPostResponse{
    posts: incidentPost[];
    total: number;
    skip:number;
    limit:number;
}

export interface incidentCreatePost{
    title: string;
    body: string;
    tags: string[];
    userId: number;

    
}