import {
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MatSortHeader } from '@angular/material/sort';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ApiPage } from '../../../services/api/api-page.model';
import { RequestState } from '../../../services/api/request-state.enum';
import {
  FilterMode,
  FilterType,
  InboDataTableColumnConfiguration,
} from '../column-configuration.model';
import {
  InboDataTableComponent,
  InboDataTableDensity,
  InboDatatableItem,
} from '../inbo-data-table.component';
import { InboTableActionsDirective } from '../inbo-table-actions.directive';
import { InboTableCellDirective } from '../inbo-table-cell.directive';

interface TestRow extends InboDatatableItem {
  name: string;
  id: number;
  label: string;
}

const page: ApiPage<TestRow> = {
  content: [{ name: 'First', id: 1, label: 'One' }],
  pageable: {
    empty: false,
    first: true,
    last: true,
    pageNumber: 0,
    pageSize: 5,
    sorted: false,
    totalElements: 1,
    totalPages: 1,
  },
};

describe('InboDataTableComponent column options', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;
  let component: InboDataTableComponent<TestRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
  });

  function setColumns(
    columns: InboDataTableColumnConfiguration<TestRow>
  ): void {
    fixture.componentRef.setInput('columnConfiguration', columns);
    fixture.detectChanges();
  }

  // Both members serve the component's own template, so they are protected.
  // These tests assert on them deliberately rather than through the rendered
  // DOM, which is why they reach past the modifier.
  function columnViewModels() {
    return component['displayColumnViewModels']();
  }

  function columnStyles(key: keyof TestRow) {
    return component['getColumnStyles'](key);
  }

  it('uses sortablePropertyName before sortable column name', () => {
    setColumns({
      id: { name: 'ID', sortable: true, sortablePropertyName: 'customId' },
    });

    expect(columnViewModels()[0]?.sortId).toBe('customId');
  });

  it('keeps the table and paginator in one intrinsic-width container', () => {
    setColumns({ name: { name: 'Name' } });

    const scrollContent = fixture.nativeElement.querySelector(
      '.table-scroll-container'
    ) as HTMLElement;
    const table = scrollContent.querySelector('table') as HTMLTableElement;
    const paginator = scrollContent.querySelector(
      'mat-paginator'
    ) as HTMLElement;

    expect(table.parentElement).toBe(scrollContent);
    expect(paginator.parentElement).toBe(scrollContent);
    expect(paginator.style.minWidth).toBe('');
  });

  it('uses the column key when sortable is true', () => {
    setColumns({ id: { name: 'ID', sortable: true } });

    expect(columnViewModels()[0]?.sortId).toBe('id');
  });

  it('disables sorting when no sort option is configured', () => {
    setColumns({ id: { name: 'ID' } });

    expect(columnViewModels()[0]?.sortId).toBeNull();
  });

  it('keeps getColumnStyles rem width precedence', () => {
    setColumns({
      id: {
        name: 'ID',
        style: { width: '30%' },
        width: 120,
        widthRems: 8,
      },
    });

    expect(columnStyles('id').minWidth).toBe('8rem');
    expect(columnStyles('id').width).toBeUndefined();
    expect(columnStyles('id').maxWidth).toBeUndefined();
  });

  it('clips a width-bounded cell to one line and puts the full value on the title', () => {
    const longName =
      'Afvissingen Instituut voor Landbouw- en Visserijonderzoek';
    fixture.componentRef.setInput('dataPage', {
      ...page,
      content: [{ name: longName, id: 1, label: 'One' }],
    });
    setColumns({ name: { name: 'Naam', widthRems: 8 } });

    const clip = fixture.nativeElement.querySelector(
      'td.mat-column-name .cell-clip'
    ) as HTMLElement;
    const cell = fixture.nativeElement.querySelector(
      'td.mat-column-name'
    ) as HTMLElement;

    expect(clip).not.toBeNull();
    expect(clip.title).toBe(longName);
    expect(clip.textContent?.trim()).toBe(longName);
    expect(getComputedStyle(clip).textOverflow).toBe('ellipsis');
    expect(getComputedStyle(clip).whiteSpace).toBe('nowrap');
    expect(cell.style.minWidth).toBe('8rem');
    expect(cell.style.maxWidth).toBe('');
    expect(
      (
        fixture.nativeElement.querySelector('th.mat-column-name') as HTMLElement
      ).classList.contains('cell-bounded')
    ).toBeTrue();
  });

  it('leaves a column without a width unclipped', () => {
    setColumns({ name: { name: 'Naam' } });

    expect(fixture.nativeElement.querySelector('.cell-clip')).toBeNull();
    expect(columnStyles('name').minWidth).toBeUndefined();
    expect(
      fixture.nativeElement
        .querySelector('table')
        .classList.contains('has-bounded-column')
    ).toBeFalse();
  });

  it('gives free space to the bounded column and hugs the others', () => {
    setColumns({
      name: { name: 'Naam', widthRems: 8 },
      label: { name: 'Code' },
    });

    const table = fixture.nativeElement.querySelector('table') as HTMLElement;
    const nameCell = fixture.nativeElement.querySelector(
      'td.mat-column-name'
    ) as HTMLElement;
    const codeCell = fixture.nativeElement.querySelector(
      'td.mat-column-label'
    ) as HTMLElement;

    expect(table.classList.contains('has-bounded-column')).toBeTrue();
    expect(nameCell.classList.contains('cell-bounded')).toBeTrue();
    expect(nameCell.classList.contains('cell-hug')).toBeFalse();
    expect(codeCell.classList.contains('cell-hug')).toBeTrue();
    expect(getComputedStyle(codeCell).whiteSpace).toBe('nowrap');
  });

  it('caps maxWidthRems without letting that column take the free space', () => {
    setColumns({
      name: { name: 'Naam', widthRems: 8 },
      label: { name: 'Code', maxWidthRems: 4 },
    });

    const codeCell = fixture.nativeElement.querySelector(
      'td.mat-column-label'
    ) as HTMLElement;

    expect(codeCell.style.width).toBe('4rem');
    expect(codeCell.style.maxWidth).toBe('4rem');
    expect(codeCell.classList.contains('cell-hug')).toBeTrue();
    expect(codeCell.querySelector('.cell-clip')).not.toBeNull();
    expect(
      (
        fixture.nativeElement.querySelector('td.mat-column-name') as HTMLElement
      ).classList.contains('cell-bounded')
    ).toBeTrue();
  });

  it('sets stickyEnd on computed view models', () => {
    setColumns({
      name: { name: 'Name' },
      id: { name: 'ID', stickyEnd: true },
    });

    expect(columnViewModels()).toEqual([
      jasmine.objectContaining({
        key: 'name',
        stickyEnd: false,
      }),
      jasmine.objectContaining({
        key: 'id',
        stickyEnd: true,
      }),
    ]);
  });

  it('normalizes undefined configured column entries into inert view models', () => {
    const columns: InboDataTableColumnConfiguration<TestRow> = {
      id: undefined,
    };

    expect(() => setColumns(columns)).not.toThrow();

    expect(columnViewModels()).toEqual([
      jasmine.objectContaining({
        key: 'id',
        isConfigured: false,
        styles: {},
        sortId: null,
        stickyEnd: false,
        column: jasmine.objectContaining({
          name: '',
        }),
      }),
    ]);

    const headerText = (
      fixture.debugElement.query(By.css('th.mat-column-id .column-name'))
        ?.nativeElement as HTMLElement
    )?.textContent;
    const withoutWhitespace = (headerText ?? '').replace(/\s/g, '');
    expect(withoutWhitespace).toBe('');
  });

  it('binds the fallback column name to the sort header', () => {
    setColumns({ id: { name: 'ID', sortable: true } });

    const sortHeader = fixture.debugElement
      .query(By.directive(MatSortHeader))
      .injector.get(MatSortHeader);

    expect(sortHeader.id).toBe('id');
    expect(sortHeader.disabled).toBeFalse();
  });

  it('binds sortablePropertyName without sortable as an enabled sort header', () => {
    setColumns({ id: { name: 'ID', sortablePropertyName: 'customId' } });

    const sortHeader = fixture.debugElement
      .query(By.directive(MatSortHeader))
      .injector.get(MatSortHeader);

    expect(sortHeader.id).toBe('customId');
    expect(sortHeader.disabled).toBeFalse();
  });

  it('renders a disabled sort header when no sort option is configured', () => {
    setColumns({ id: { name: 'ID' } });

    const sortHeader = fixture.debugElement
      .query(By.directive(MatSortHeader))
      .injector.get(MatSortHeader);

    expect(sortHeader.disabled).toBeTrue();
  });

  it('aligns the header like the column cells', () => {
    setColumns({
      id: { name: 'ID', style: { textAlign: 'center' } },
      name: { name: 'Name', style: { textAlign: 'right' } },
    });

    const headers = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        'th.data-table-header-cell'
      )
    );
    expect(headers[0].classList).toContain('align-center');
    expect(headers[1].classList).toContain('align-end');
    expect(
      getComputedStyle(
        headers[0].querySelector('.mat-sort-header-container') as Element
      ).justifyContent
    ).toBe('center');
  });

  it('renders sticky classes only for stickyEnd columns', async () => {
    setColumns({
      name: { name: 'Name' },
      id: { name: 'ID', stickyEnd: true },
      label: { name: 'Label', stickyEnd: true },
    });
    await fixture.whenStable();
    await fixture.whenRenderingDone();
    fixture.detectChanges();

    for (const stickyColumn of ['id', 'label']) {
      for (const selector of [
        `th.mat-column-${stickyColumn}`,
        `td.mat-column-${stickyColumn}`,
      ]) {
        const cell = fixture.debugElement.query(By.css(selector));
        expect(cell).withContext(`${selector} should exist`).not.toBeNull();

        const element = cell!.nativeElement as HTMLElement;
        expect(element.classList.contains('mat-mdc-table-sticky'))
          .withContext(`${selector} sticky class`)
          .toBeTrue();
        expect(getComputedStyle(element).position)
          .withContext(`${selector} computed sticky position`)
          .toBe('sticky');
      }
    }

    for (const selector of ['th.mat-column-name', 'td.mat-column-name']) {
      const cell = fixture.debugElement.query(By.css(selector));
      expect(cell).withContext(`${selector} should exist`).not.toBeNull();

      const element = cell!.nativeElement as HTMLElement;
      expect(element.classList.contains('mat-mdc-table-sticky'))
        .withContext(`${selector} should not be sticky`)
        .toBeFalse();
    }
  });
});

describe('InboDataTableComponent filter restore', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
  });

  it('shows parent-provided filterValues in the column filter input', async () => {
    fixture.componentRef.setInput('columnConfiguration', {
      name: {
        name: 'Name',
        filterable: true,
        filterType: FilterType.Text,
        filterMode: FilterMode.Local,
      },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
    fixture.componentRef.setInput('filterValues', { name: 'First' });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const input = fixture.debugElement.query(By.css('th.mat-column-name input'))
      ?.nativeElement as HTMLInputElement | undefined;

    expect(input).withContext('filter input should exist').toBeDefined();
    expect(input?.value).toBe('First');
  });

  it('does not emit filterChanged when the parent restores filterValues', async () => {
    fixture.componentRef.setInput('columnConfiguration', {
      name: {
        name: 'Name',
        filterable: true,
        filterType: FilterType.Text,
        filterMode: FilterMode.Remote,
      },
    } satisfies InboDataTableColumnConfiguration<TestRow>);

    const emitted: Array<Record<string, string>> = [];
    fixture.componentInstance.filterChanged.subscribe(value =>
      emitted.push(value)
    );

    fixture.componentRef.setInput('filterValues', { name: 'First' });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(emitted).toEqual([]);
  });

  it('writes an applied remote filter through the filterValues model', () => {
    fixture.componentRef.setInput('columnConfiguration', {
      name: {
        name: 'Name',
        filterable: true,
        filterType: FilterType.Text,
        filterMode: FilterMode.Remote,
      },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
    fixture.detectChanges();

    const emitted: Array<Record<string, string>> = [];
    fixture.componentInstance.filterChanged.subscribe(value =>
      emitted.push(value)
    );

    fixture.componentInstance['updateTemporaryFilter']('name', 'First');
    fixture.componentInstance['applyFilter']('name');

    expect(fixture.componentInstance.filterValues()).toEqual({ name: 'First' });
    expect(emitted).toEqual([{ name: 'First' }]);
  });
});

describe('InboDataTableComponent page size', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
    fixture.componentRef.setInput('columnConfiguration', {
      name: { name: 'Name' },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
  });

  it('hides the page-size selector by default', () => {
    fixture.detectChanges();

    const paginator = fixture.debugElement.query(By.css('mat-paginator'));
    expect(paginator.componentInstance.hidePageSize).toBeTrue();
  });

  it('shows the page-size selector when hidePageSize is false', () => {
    fixture.componentRef.setInput('hidePageSize', false);
    fixture.componentRef.setInput('pageSizeOptions', [20, 50, 100]);
    fixture.detectChanges();

    const paginator = fixture.debugElement.query(By.css('mat-paginator'));
    expect(paginator.componentInstance.hidePageSize).toBeFalse();
    expect(paginator.componentInstance.pageSizeOptions).toEqual([20, 50, 100]);
  });

  it('applies a paginator page-size change while clientSideProcessing is on', () => {
    fixture.componentRef.setInput('dataPage', {
      content: Array.from({ length: 10 }, (_, index) => ({
        name: `Row ${index}`,
        id: index,
        label: `${index}`,
      })),
      pageable: {
        empty: false,
        first: true,
        last: false,
        pageNumber: 0,
        pageSize: 5,
        sorted: false,
        totalElements: 10,
        totalPages: 2,
      },
    } satisfies ApiPage<TestRow>);
    fixture.componentRef.setInput('clientSideProcessing', true);
    fixture.componentRef.setInput('clientPageSize', 5);
    fixture.componentRef.setInput('hidePageSize', false);
    fixture.detectChanges();

    expect(fixture.componentInstance['dataForRender']().length).toBe(5);

    fixture.componentInstance['handlePageEvent']({
      pageIndex: 0,
      previousPageIndex: 0,
      pageSize: 10,
      length: 10,
    });

    expect(fixture.componentInstance['dataForRender']().length).toBe(10);
  });
});

describe('InboDataTableComponent row click', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
    fixture.componentRef.setInput('columnConfiguration', {
      name: { name: 'Name' },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
  });

  function clickFirstRow(): Array<TestRow> {
    const emitted: Array<TestRow> = [];
    fixture.componentInstance.clickItem.subscribe(row => emitted.push(row));
    fixture.debugElement
      .query(By.css('tr[mat-row]'))
      .triggerEventHandler('click');
    return emitted;
  }

  it('emits clickItem from a row click by default', () => {
    fixture.detectChanges();
    expect(clickFirstRow()).toEqual([page.content[0]]);
  });

  it('does not emit clickItem from a row click when rowClickable is false', () => {
    fixture.componentRef.setInput('rowClickable', false);
    fixture.detectChanges();
    expect(clickFirstRow()).toEqual([]);
  });
});

describe('InboDataTableComponent density', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
    fixture.componentRef.setInput('columnConfiguration', {
      name: { name: 'Name' },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
  });

  it('does not add the compact host class by default', () => {
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-density-compact')
    ).toBeFalse();
  });

  it('adds the compact host class when density is compact', () => {
    fixture.componentRef.setInput('density', 'compact');
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-density-compact')
    ).toBeTrue();
  });

  it('marks the header compact when density is compact and no column is filterable', () => {
    fixture.componentRef.setInput('density', 'compact');
    fixture.detectChanges();

    const header = fixture.nativeElement.querySelector(
      'th.data-table-header-cell'
    ) as HTMLElement | null;
    expect(header).not.toBeNull();
    expect(header!.classList.contains('compact-header')).toBeTrue();
  });

  it('centres header labels vertically when no column is filterable', () => {
    fixture.detectChanges();

    const header = fixture.nativeElement.querySelector(
      'th.data-table-header-cell'
    ) as HTMLElement;
    expect(header.classList.contains('no-filters')).toBeTrue();
    expect(getComputedStyle(header).verticalAlign).toBe('middle');
  });

  it('top-aligns header labels when a column is filterable', () => {
    fixture.componentRef.setInput('columnConfiguration', {
      name: {
        name: 'Name',
        filterable: true,
        filterType: FilterType.Text,
        filterMode: FilterMode.Local,
      },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
    fixture.detectChanges();

    const header = fixture.nativeElement.querySelector(
      'th.data-table-header-cell'
    ) as HTMLElement;
    expect(header.classList.contains('no-filters')).toBeFalse();
    expect(getComputedStyle(header).verticalAlign).toBe('top');
  });

  it('keeps a compact filter row when density is compact and a column is filterable', () => {
    fixture.componentRef.setInput('density', 'compact');
    fixture.componentRef.setInput('columnConfiguration', {
      name: {
        name: 'Name',
        filterable: true,
        filterType: FilterType.Text,
        filterMode: FilterMode.Local,
      },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
    fixture.detectChanges();

    const header = fixture.nativeElement.querySelector(
      'th.data-table-header-cell'
    ) as HTMLElement | null;
    expect(header).not.toBeNull();
    expect(header!.classList.contains('compact-header')).toBeFalse();
    expect(header!.classList.contains('compact-filters')).toBeTrue();
    expect(header!.querySelector('.filter-control-wrapper')).not.toBeNull();
  });
});

describe('InboDataTableComponent striped rows', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', actionRows);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
    fixture.componentRef.setInput('columnConfiguration', {
      name: { name: 'Name' },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
  });

  function rowBackgrounds(): Array<string> {
    return Array.from(
      fixture.nativeElement.querySelectorAll(
        'tr[mat-row]'
      ) as NodeListOf<HTMLElement>
    ).map(row => getComputedStyle(row).backgroundColor);
  }

  it('does not add the striped host class by default', () => {
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-striped')
    ).toBeFalse();
  });

  it('leaves every row the same colour by default', () => {
    fixture.detectChanges();
    const [first, second] = rowBackgrounds();
    expect(first).toBe(second);
  });

  it('adds the striped host class when striped is true', () => {
    fixture.componentRef.setInput('striped', true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-striped')
    ).toBeTrue();
  });

  it('shades every other row when striped is true', () => {
    fixture.componentRef.setInput('striped', true);
    fixture.detectChanges();
    const [first, second] = rowBackgrounds();
    expect(first).not.toBe(second);
  });
});

describe('InboDataTableComponent variant', () => {
  let fixture: ComponentFixture<InboDataTableComponent<TestRow>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InboDataTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(InboDataTableComponent<TestRow>);
    fixture.componentRef.setInput('dataPage', page);
    fixture.componentRef.setInput('dataRequestState', RequestState.SUCCESS);
    fixture.componentRef.setInput('columnConfiguration', {
      name: { name: 'Name' },
    } satisfies InboDataTableColumnConfiguration<TestRow>);
  });

  function columnName(): HTMLElement {
    return fixture.nativeElement.querySelector(
      'th.data-table-header-cell .column-name'
    ) as HTMLElement;
  }

  it('does not add the muted host class by default', () => {
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-variant-muted')
    ).toBeFalse();
    expect(getComputedStyle(columnName()).textTransform).toBe('none');
  });

  it('adds the muted host class and uppercases header labels when variant is muted', () => {
    fixture.componentRef.setInput('variant', 'muted');
    fixture.detectChanges();
    expect(
      fixture.nativeElement.classList.contains('inbo-table-variant-muted')
    ).toBeTrue();
    expect(getComputedStyle(columnName()).textTransform).toBe('uppercase');
  });
});

@Component({
  imports: [InboDataTableComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <inbo-data-table
      [dataPage]="page"
      [dataRequestState]="state"
      [columnConfiguration]="columns"
      [density]="density">
      <form inboTableFilter>
        <input aria-label="Naam" />
      </form>
    </inbo-data-table>
  `,
})
class FilterToolbarHost {
  page = page;
  state = RequestState.SUCCESS;
  density: InboDataTableDensity = 'comfortable';
  columns: InboDataTableColumnConfiguration<TestRow> = {
    name: { name: 'Name' },
  };
}

describe('InboDataTableComponent filter toolbar', () => {
  let fixture: ComponentFixture<FilterToolbarHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterToolbarHost],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterToolbarHost);
  });

  it('renders projected inboTableFilter content above the table', () => {
    fixture.detectChanges();

    const toolbar = fixture.nativeElement.querySelector(
      'form[inboTableFilter]'
    ) as HTMLElement | null;
    const table = fixture.nativeElement.querySelector(
      'table'
    ) as HTMLElement | null;

    expect(toolbar).withContext('toolbar should be projected').not.toBeNull();
    expect(table).withContext('table should render').not.toBeNull();
    expect(
      toolbar!.compareDocumentPosition(table!) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('keeps the filter toolbar visible while the table is loading', () => {
    fixture.componentInstance.state = RequestState.PENDING;
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('form[inboTableFilter]')
    ).not.toBeNull();
    expect(fixture.nativeElement.querySelector('table')).toBeNull();
  });

  it('marks the filter toolbar compact when density is compact', () => {
    fixture.componentInstance.density = 'compact';
    fixture.detectChanges();

    const toolbar = fixture.nativeElement.querySelector(
      '.table-filter-toolbar'
    ) as HTMLElement | null;
    expect(toolbar).not.toBeNull();
    expect(toolbar!.classList.contains('compact-toolbar')).toBeTrue();
  });
});

const actionRows: ApiPage<TestRow> = {
  content: [
    { name: 'First', id: 1, label: 'One' },
    { name: 'Second', id: 2, label: 'Two' },
  ],
  pageable: {
    empty: false,
    first: true,
    last: true,
    pageNumber: 0,
    pageSize: 5,
    sorted: false,
    totalElements: 2,
    totalPages: 1,
  },
};

@Component({
  imports: [InboDataTableComponent, InboTableActionsDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <inbo-data-table
      [dataPage]="page"
      [dataRequestState]="state"
      [columnConfiguration]="columns"
      [density]="density"
      (clickItem)="onClick($event)">
      <ng-template inboTableActions let-row>
        <button type="button" [attr.aria-label]="'Open ' + row.name">
          Open {{ row.name }}
        </button>
      </ng-template>
    </inbo-data-table>
  `,
})
class RowActionsHost {
  page = actionRows;
  state = RequestState.SUCCESS;
  density: 'comfortable' | 'compact' = 'comfortable';
  columns: InboDataTableColumnConfiguration<TestRow> = {
    name: { name: 'Name' },
  };
  clicks: Array<TestRow> = [];

  onClick(row: TestRow): void {
    this.clicks.push(row);
  }
}

describe('InboDataTableComponent row actions', () => {
  let fixture: ComponentFixture<RowActionsHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RowActionsHost],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(RowActionsHost);
  });

  it('renders projected inboTableActions content for each row', () => {
    fixture.detectChanges();

    const labels = Array.from(
      fixture.nativeElement.querySelectorAll(
        'td.mat-column-actionsColumn button'
      ) as NodeListOf<HTMLElement>
    ).map(button => button.getAttribute('aria-label'));

    expect(labels).toEqual(['Open First', 'Open Second']);
  });

  it('does not emit clickItem when the actions cell is clicked', () => {
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'td.mat-column-actionsColumn button'
    ) as HTMLButtonElement | null;
    expect(button).not.toBeNull();
    button!.click();

    expect(fixture.componentInstance.clicks).toEqual([]);
  });

  it('lets a compact actions column grow to fit its label', () => {
    fixture.componentInstance.density = 'compact';
    fixture.detectChanges();

    const cell = fixture.nativeElement.querySelector(
      'td.mat-column-actionsColumn'
    ) as HTMLElement;
    const style = getComputedStyle(cell);

    expect(style.minWidth).toBe('40px');
    expect(style.maxWidth).toBe('none');
    expect(style.whiteSpace).toBe('nowrap');
  });

  it('keeps the actions column stuck to the end of the row', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    await fixture.whenRenderingDone();
    fixture.detectChanges();

    for (const selector of [
      'th.mat-column-actionsColumn',
      'td.mat-column-actionsColumn',
    ]) {
      const cell = fixture.debugElement.query(By.css(selector));
      expect(cell).withContext(`${selector} should exist`).not.toBeNull();
      const element = cell!.nativeElement as HTMLElement;
      expect(element.classList.contains('mat-mdc-table-sticky'))
        .withContext(`${selector} sticky class`)
        .toBeTrue();
    }
  });
});

@Component({
  imports: [InboDataTableComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <inbo-data-table
      [dataPage]="page"
      [dataRequestState]="state"
      [columnConfiguration]="columns" />
  `,
})
class NoRowActionsHost {
  page = actionRows;
  state = RequestState.SUCCESS;
  columns: InboDataTableColumnConfiguration<TestRow> = {
    name: { name: 'Name' },
  };
}

describe('InboDataTableComponent without row actions', () => {
  it('does not render an actions column', async () => {
    await TestBed.configureTestingModule({
      imports: [NoRowActionsHost],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(NoRowActionsHost);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('td.mat-column-actionsColumn')
    ).toBeNull();
  });
});

@Component({
  imports: [InboDataTableComponent, InboTableCellDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <inbo-data-table
      [dataPage]="page"
      [dataRequestState]="state"
      [columnConfiguration]="columns"
      [rowClickable]="false">
      <ng-template inboTableCell="name" let-row>
        <a [attr.href]="'/items/' + row.id">{{ row.name }}-{{ row.id }}</a>
      </ng-template>
    </inbo-data-table>
  `,
})
class CellSlotHost {
  page = actionRows;
  state = RequestState.SUCCESS;
  columns: InboDataTableColumnConfiguration<TestRow> = {
    name: { name: 'Name' },
    label: { name: 'Label' },
  };
}

describe('InboDataTableComponent cell slots', () => {
  let fixture: ComponentFixture<CellSlotHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CellSlotHost],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(CellSlotHost);
  });

  it('renders inboTableCell content for the named column with the row as context', () => {
    fixture.detectChanges();

    const links = Array.from(
      fixture.nativeElement.querySelectorAll(
        'td.mat-column-name a'
      ) as NodeListOf<HTMLAnchorElement>
    ).map(link => ({
      text: link.textContent?.trim(),
      href: link.getAttribute('href'),
    }));

    expect(links).toEqual([
      { text: 'First-1', href: '/items/1' },
      { text: 'Second-2', href: '/items/2' },
    ]);
  });

  it('leaves columns without a slot as plain cell text', () => {
    fixture.detectChanges();

    const labels = Array.from(
      fixture.nativeElement.querySelectorAll(
        'td.mat-column-label'
      ) as NodeListOf<HTMLElement>
    ).map(cell => cell.textContent?.trim());

    expect(labels).toEqual(['One', 'Two']);
  });

  it('clips a projected link with the column and titles the underlying value', () => {
    fixture.componentInstance.columns = {
      name: { name: 'Name', widthRems: 8 },
      label: { name: 'Label' },
    };
    fixture.detectChanges();

    const clip = fixture.nativeElement.querySelector(
      'td.mat-column-name .cell-clip'
    ) as HTMLElement;
    const link = clip.querySelector('a');

    expect(link?.textContent?.trim()).toBe('First-1');
    expect(clip.title).toBe('First');
    expect(
      fixture.nativeElement.querySelector('td.mat-column-label .cell-clip')
    ).toBeNull();
  });
});

@Component({
  imports: [InboDataTableComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ng-template #labelTpl let-value let-item="item">
      <span>cell:{{ value }}:{{ item.id }}</span>
    </ng-template>
    <inbo-data-table
      [dataPage]="page"
      [dataRequestState]="state"
      [columnConfiguration]="columns" />
  `,
})
class CellTemplateHost implements OnInit {
  @ViewChild('labelTpl', { static: true })
  labelTpl!: TemplateRef<unknown>;
  page = actionRows;
  state = RequestState.SUCCESS;
  columns!: InboDataTableColumnConfiguration<TestRow>;

  ngOnInit(): void {
    this.columns = {
      name: { name: 'Name' },
      label: { name: 'Label', cellTemplate: this.labelTpl },
    };
  }
}

describe('InboDataTableComponent cellTemplate', () => {
  it('still outlets columnConfiguration.cellTemplate with the cell value', async () => {
    await TestBed.configureTestingModule({
      imports: [CellTemplateHost],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    const fixture = TestBed.createComponent(CellTemplateHost);
    fixture.detectChanges();

    const labels = Array.from(
      fixture.nativeElement.querySelectorAll(
        'td.mat-column-label span'
      ) as NodeListOf<HTMLElement>
    ).map(span => span.textContent?.trim());

    expect(labels).toEqual(['cell:One:1', 'cell:Two:2']);
  });
});
