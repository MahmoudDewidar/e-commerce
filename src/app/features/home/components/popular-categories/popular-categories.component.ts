import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { Categories } from '../../../../core/models/categories.interface';

@Component({
  selector: 'app-popular-categories',
  imports: [],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css',
})
export class PopularCategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);


categotiesList:Categories[]=[] 


  ngOnInit():void{
  this.getAllCategoriesData();
}
  getAllCategoriesData(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
this.categotiesList= res.data

      },
      error:(err)=>{console.log(err)}
    });
  }
}
