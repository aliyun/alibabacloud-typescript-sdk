// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CacheTranslateResponseBodyData extends $dara.Model {
  hit?: boolean;
  targetText?: string;
  updated?: boolean;
  static names(): { [key: string]: string } {
    return {
      hit: 'hit',
      targetText: 'targetText',
      updated: 'updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hit: 'boolean',
      targetText: 'string',
      updated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CacheTranslateResponseBody extends $dara.Model {
  code?: string;
  data?: CacheTranslateResponseBodyData;
  httpStatusCode?: string;
  message?: string;
  requestId?: string;
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CacheTranslateResponseBodyData,
      httpStatusCode: 'string',
      message: 'string',
      requestId: 'string',
      success: 'string',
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

