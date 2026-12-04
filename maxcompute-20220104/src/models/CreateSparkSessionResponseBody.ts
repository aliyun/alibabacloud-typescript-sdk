// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSparkSessionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ticket ID of the creation request. Pass this value when you call GetSparkSession.
   * 
   * @example
   * 3f82546c-fc23-49cb-97b9-001d69cc5218
   */
  ticketId?: string;
  static names(): { [key: string]: string } {
    return {
      ticketId: 'ticketId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ticketId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateSparkSessionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ticket for the asynchronous creation request.
   */
  data?: CreateSparkSessionResponseBodyData;
  /**
   * @remarks
   * The error code returned when the API request fails.
   * 
   * @example
   * Bad Request
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the API request fails.
   * 
   * @example
   * Invalid request parameter.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the API request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 688003E1-D1B4-5468-957E-2FFB3AC8D79B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: CreateSparkSessionResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

