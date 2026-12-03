// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeAiFunctionAsyncResponseBodyData extends $dara.Model {
  dt?: string;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dt: 'dt',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dt: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InvokeAiFunctionAsyncResponseBody extends $dara.Model {
  data?: InvokeAiFunctionAsyncResponseBodyData;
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
      data: InvokeAiFunctionAsyncResponseBodyData,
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

