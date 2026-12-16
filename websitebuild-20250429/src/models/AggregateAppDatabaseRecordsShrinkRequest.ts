// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsShrinkRequest extends $dara.Model {
  bizId?: string;
  distinctField?: string;
  filtersShrink?: string;
  groupByShrink?: string;
  includeDeleted?: boolean;
  limit?: number;
  metricsShrink?: string;
  mode?: string;
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      distinctField: 'DistinctField',
      filtersShrink: 'Filters',
      groupByShrink: 'GroupBy',
      includeDeleted: 'IncludeDeleted',
      limit: 'Limit',
      metricsShrink: 'Metrics',
      mode: 'Mode',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      distinctField: 'string',
      filtersShrink: 'string',
      groupByShrink: 'string',
      includeDeleted: 'boolean',
      limit: 'number',
      metricsShrink: 'string',
      mode: 'string',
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

