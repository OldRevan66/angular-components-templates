import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryToPartType',
})
export class CategoryToPartTypePipe implements PipeTransform {

  transform(category: string, uppercase: boolean): string {
    //Capitalize the first letter and make the text singular by removing the last letter (s) from the category string
    if (uppercase) {
      return category[0].toUpperCase() + category.slice(1, -1);
    }
    else {
      return category.slice(0, -1);
    }
  }

}
