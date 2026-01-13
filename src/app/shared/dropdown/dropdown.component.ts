import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.css'
})
export class DropdownComponent {
  private _options: string[] = [];
  selectedValue: string = "";

  @Output() selectionChange = new EventEmitter<string>();

  @Input({ required: true }) title!: string;
  @Input({ required: true })
  set options(value: string[]) {
    this._options = value || [];
    if (this._options.length === 1) {
      this.selectedValue = this._options[0];
      this.selectionChange.emit(this.selectedValue);
    } else {
      this.selectedValue = "";
    }
  }
  get options(): string[] {
    return this._options;
  }

  get getIcon() {
    if (this.title === "sugar") {
      return "fa fa-cubes"
    } else if (this.title === "ice") {
      return "fa fa-snowflake-o"
    }
    return ""
  }

  get isMultiple() {
    return this.options.length > 1 || this.options?.length === 0;
  }
}
