import { Component, OnInit } from '@angular/core';
import { Recipe } from '../models/recipe.model';
import { RecipeService } from '../recipe.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-recipe-form',
  templateUrl: './recipe-form.component.html',
  styleUrls: ['./recipe-form.component.css']
})
export class RecipeFormComponent implements OnInit {
  recipeForm!: FormGroup;
  recipes: Recipe[] = [];
  editingIndex: number | null = null;

  constructor(private fb: FormBuilder, private recipeService: RecipeService) { }

  ngOnInit(): void {
    this.recipeForm = this.fb.group({
      title: [''],
      category: [''],
      imageUrl: [''],
      ingredients: [[]],
      instructions: ['']

    });
    this.getRecipes();

  }

  getRecipes(): void {
    this.recipeService.getAll().subscribe((data: Recipe[]) => {
      this.recipes = data;
    });
  }

  addrecipe(): void {
  if (this.recipeForm.invalid) {
    alert("Please fill all fields.");
    return;
  }

  const formData = this.recipeForm.value;

  if (this.editingIndex !== null && this.recipes[this.editingIndex]) {
    const recipeId = this.recipes[this.editingIndex].id;

    this.recipeService.update(recipeId, { id: recipeId, ...formData }).subscribe(
      () => {
        // update local array
        this.recipes[this.editingIndex!] = { id: recipeId, ...formData };
        this.editingIndex = null;
        this.recipeForm.reset();
        alert("Recipe updated!");
      },
      (error) => {
        console.error("Error updating:", error);
        alert("Failed to update recipe.");
      }
    );
  } else {
    // Add new recipe
    const newId = this.recipes.length > 0 ? Math.max(...this.recipes.map(r => r.id || 0)) + 1 : 1;
    const newRecipe = { id: newId, ...formData };

    this.recipeService.create(newRecipe).subscribe(
      () => {
        this.recipes.push(newRecipe);
        this.recipeForm.reset();
        alert("New recipe added!");
      },
      (error) => {
        console.error("Error adding:", error);
        alert("Failed to add recipe.");
      }
    );
  }
}


  deleteRecipe(id: number) {
    const confirmDelete = confirm('Are you sure you want to delete this recipe?');
    if (confirmDelete) {

      this.recipeService.delete(id).subscribe(() => {
        this.getRecipes();

      }, error => {
        console.error('Error deleting recipe:', error);
        alert('Failed to delete recipe. Please try again later.');
      });
    }
  }

  
  editRecipe(index:number) {
    const recipe = this.recipes[index];
    this.recipeForm.setValue({
      title: recipe.title,
      category: recipe.category,
      imageUrl: recipe.imageUrl,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions
    });
   this.editingIndex = index; // Set the index of the recipe being edited
   //this.recipeForm.reset();
   //window.scrollTo({top:0,behavior:'smooth' }); // Scroll to the top of the page
   alert("Editing Recipe: " + recipe.title);
  }

}
