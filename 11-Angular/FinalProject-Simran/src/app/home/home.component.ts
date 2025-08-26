import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  sampleRecipes = [
  {
    title: 'Spaghetti Bowl',
    image: 'https://cdn1.mutti-parma.com/spai/q_glossy+ret_img+to_webp/mutti-parma.com/app/uploads/2024/03/spaghetti-assassina-mutti-1-scaled.jpg'
  },
  {
    title: 'Grilled Chicken',
    image: 'https://www.allrecipes.com/thmb/SoBuPU73KcbYHl3Kp3j8Xx4A3fc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/8805-CrispyFriedChicken-mfs-3x2-072-d55b8406d4ae45709fcdeb58a04143c2.jpg'
  },
  {
    title: 'Veggie Delight',
    image: 'https://5.imimg.com/data5/LX/TL/GLADMIN-27552342/veggie-delight-burger-500x500.png'
  },
  {
    title: 'Chaat',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Dahi_puri%2C_Doi_phuchka.jpg'
  },
  {
    title: 'Pizza',
    image: 'https://imgmediagumlet.lbb.in/media/2023/05/646c9bc6c2942c52a010ba74_1684839366658.jpg'
  }
];


}
