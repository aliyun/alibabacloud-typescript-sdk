// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryAppDatabaseRecordsShrinkRequest extends $dara.Model {
  bizId?: string;
  cursorShrink?: string;
  filtersShrink?: string;
  includeShrink?: string;
  includeDeleted?: boolean;
  includeDeletedChildren?: boolean;
  needTotal?: boolean;
  orderByShrink?: string;
  page?: number;
  pageSize?: number;
  paginationMode?: string;
  selectShrink?: string;
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      cursorShrink: 'Cursor',
      filtersShrink: 'Filters',
      includeShrink: 'Include',
      includeDeleted: 'IncludeDeleted',
      includeDeletedChildren: 'IncludeDeletedChildren',
      needTotal: 'NeedTotal',
      orderByShrink: 'OrderBy',
      page: 'Page',
      pageSize: 'PageSize',
      paginationMode: 'PaginationMode',
      selectShrink: 'Select',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      cursorShrink: 'string',
      filtersShrink: 'string',
      includeShrink: 'string',
      includeDeleted: 'boolean',
      includeDeletedChildren: 'boolean',
      needTotal: 'boolean',
      orderByShrink: 'string',
      page: 'number',
      pageSize: 'number',
      paginationMode: 'string',
      selectShrink: 'string',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

