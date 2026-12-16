// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsRequest extends $dara.Model {
  bizId?: string;
  distinctField?: string;
  filters?: { [key: string]: any }[];
  groupBy?: string[];
  includeDeleted?: boolean;
  limit?: number;
  metrics?: { [key: string]: any }[];
  mode?: string;
  table?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      distinctField: 'DistinctField',
      filters: 'Filters',
      groupBy: 'GroupBy',
      includeDeleted: 'IncludeDeleted',
      limit: 'Limit',
      metrics: 'Metrics',
      mode: 'Mode',
      table: 'Table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      distinctField: 'string',
      filters: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      groupBy: { 'type': 'array', 'itemType': 'string' },
      includeDeleted: 'boolean',
      limit: 'number',
      metrics: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      mode: 'string',
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.groupBy)) {
      $dara.Model.validateArray(this.groupBy);
    }
    if(Array.isArray(this.metrics)) {
      $dara.Model.validateArray(this.metrics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

