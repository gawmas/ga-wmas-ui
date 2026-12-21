import { Component, input, OnInit, Output } from "@angular/core";
import { DrawerCloseEvent } from "@model";
import { Drawer, DrawerInterface, DrawerOptions, InstanceOptions } from "flowbite";
import { Subject } from "rxjs";

@Component({
  selector: 'gawmas-drawer',
  standalone: true,
  template: `
    <div [id]="targetElement()" data-modal-backdrop="static"
      class="fixed w-[100%] z-100 lg:w-10/12 top-0 left-0 z-40 h-screen overflow-y-auto transition-transform -translate-x-full bg-gray-800"
      tabindex="-1">
      <ng-content></ng-content>
    </div>
  `
})
export class DrawerComponent implements OnInit {

  targetElement = input.required<string>();

  private closeEventSubject = new Subject<DrawerCloseEvent>();
  @Output() closeEvent: Subject<DrawerCloseEvent> = this.closeEventSubject;

  options: DrawerOptions = {
    placement: 'left',
    backdrop: true,
    bodyScrolling: false,
    edge: false,
    edgeOffset: '',
    backdropClasses: 'bg-gray-900/80 backdrop-blur-sm fixed inset-0 z-30',
  };

  instanceOptions: InstanceOptions = {};

  drawer: DrawerInterface = {} as DrawerInterface;

  closeAction: DrawerCloseEvent = { closed: false };

  ngOnInit(): void {
    this.instanceOptions = {
      id: `${this.targetElement()}`,
      override: true
    }
  }

  public open(): void {
    let element = document.getElementById(this.targetElement()) as HTMLElement;
    this.drawer = new Drawer(element, this.options, this.instanceOptions);
    this.drawer.show();
  }

  public save(data?: any): void {
    this.drawer.hide();
    this.closeAction.saved = true;
    this.closeAction.closed = true;
    this.closeAction.data = data ? data : undefined;
    this.closeEventSubject?.next(this.closeAction);
  }

  public close(): void {
    if (Object.keys(this.drawer).length !== 0) {
      this.drawer.hide();
    }
    this.closeAction.closed = true;
    this.closeAction.saved = false;
    this.closeEventSubject?.next(this.closeAction);
  }

  public isOpen(): boolean {
    return this.drawer._visible;
  }

}
