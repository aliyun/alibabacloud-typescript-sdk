// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetIncidentApiGrayStatusResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 是否在OpenAPI灰度内
   */
  openApiEnabled?: boolean;
  uid?: string;
  static names(): { [key: string]: string } {
    return {
      openApiEnabled: 'OpenApiEnabled',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      openApiEnabled: 'boolean',
      uid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetIncidentApiGrayStatusResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * OpenAPI灰度状态
   */
  data?: GetIncidentApiGrayStatusResponseBodyData;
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
      code: 'number',
      data: GetIncidentApiGrayStatusResponseBodyData,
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

