// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AggregateAppDatabaseRecordsResponseBodyData extends $dara.Model {
  rows?: { [key: string]: any }[];
  specs?: { [key: string]: any }[];
  values?: any[];
  static names(): { [key: string]: string } {
    return {
      rows: 'Rows',
      specs: 'Specs',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rows: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      specs: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      values: { 'type': 'array', 'itemType': 'any' },
    };
  }

  validate() {
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    if(Array.isArray(this.specs)) {
      $dara.Model.validateArray(this.specs);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AggregateAppDatabaseRecordsResponseBody extends $dara.Model {
  code?: string;
  data?: AggregateAppDatabaseRecordsResponseBodyData;
  message?: string;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: AggregateAppDatabaseRecordsResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

