import { Component, OnInit } from '@angular/core';
import { RecipeService } from '../recipe.service';
import { Recipe } from '../models/recipe.model';
import { MatDialog } from '@angular/material/dialog';
import { RecipeDialogComponent } from '../recipe-dialog/recipe-dialog.component';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit{
  recipes: Recipe[] = [];
  // filteredRecipes :Recipe[] = [];
  searchQuery: string = '';
  selectedCategory: string = '';

  constructor(private recipeService: RecipeService, private dialog: MatDialog){}

  ngOnInit(): void {
    this.recipeService.getAll().subscribe((data:Recipe[]) => {
      this.recipes = data;
      // this.filteredRecipes = data; 

    })
  }
  openRecipeDialog(recipe:any):void{
    this.dialog.open(RecipeDialogComponent, {
      width: '400px',
      data: recipe
    });
  }
  filterRecipes():Recipe[]{
    const query = this.searchQuery.toLowerCase().trim();
    const filtered:any = this.recipes.filter(recipe => 
      recipe.title.toLowerCase().includes(query) || 
      recipe.category.toLowerCase().includes(query) 
    );
    console.log(filtered);
      return filtered;
  }
  selectCategory(category:string) : void {
    this.selectedCategory = category;
    this.filterRecipes();
  }


}
