// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAiFunctionResultResponseBodyData extends $dara.Model {
  dt?: string;
  functionName?: string;
  functionVersion?: string;
  outputs?: { [key: string]: string };
  requestId?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      dt: 'dt',
      functionName: 'functionName',
      functionVersion: 'functionVersion',
      outputs: 'outputs',
      requestId: 'requestId',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dt: 'string',
      functionName: 'string',
      functionVersion: 'string',
      outputs: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.outputs) {
      $dara.Model.validateMap(this.outputs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAiFunctionResultResponseBody extends $dara.Model {
  data?: GetAiFunctionResultResponseBodyData;
  errorCode?: string;
  errorMessage?: string;
  httpCode?: number;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      httpCode: 'httpCode',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAiFunctionResultResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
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

