// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CacheLoadTaskInfo extends $dara.Model {
  catalogId?: string;
  completedFiles?: number;
  database?: string;
  enumeratedFiles?: number;
  enumerationDone?: boolean;
  extraOptions?: { [key: string]: string };
  failedFiles?: number;
  lastError?: string;
  loadedBytes?: number;
  path?: string;
  startedAt?: number;
  status?: string;
  table?: string;
  taskId?: string;
  taskUpdatedAt?: number;
  totalBytes?: number;
  totalFiles?: number;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      completedFiles: 'completedFiles',
      database: 'database',
      enumeratedFiles: 'enumeratedFiles',
      enumerationDone: 'enumerationDone',
      extraOptions: 'extraOptions',
      failedFiles: 'failedFiles',
      lastError: 'lastError',
      loadedBytes: 'loadedBytes',
      path: 'path',
      startedAt: 'startedAt',
      status: 'status',
      table: 'table',
      taskId: 'taskId',
      taskUpdatedAt: 'taskUpdatedAt',
      totalBytes: 'totalBytes',
      totalFiles: 'totalFiles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      completedFiles: 'number',
      database: 'string',
      enumeratedFiles: 'number',
      enumerationDone: 'boolean',
      extraOptions: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      failedFiles: 'number',
      lastError: 'string',
      loadedBytes: 'number',
      path: 'string',
      startedAt: 'number',
      status: 'string',
      table: 'string',
      taskId: 'string',
      taskUpdatedAt: 'number',
      totalBytes: 'number',
      totalFiles: 'number',
    };
  }

  validate() {
    if(this.extraOptions) {
      $dara.Model.validateMap(this.extraOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

