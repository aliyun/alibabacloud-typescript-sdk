// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateResourcePlanWithFlinkConfAsyncResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ticket ID used to query the asynchronous operation result.
   * 
   * @example
   * b3dcdb25-bf36-457d-92ba-a36077e8****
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

export class GenerateResourcePlanWithFlinkConfAsyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * - If success is true, the asynchronous operation result information is returned.
   * 
   * - If success is false, a null value is returned.
   */
  data?: GenerateResourcePlanWithFlinkConfAsyncResponseBodyData;
  /**
   * @remarks
   * - If success is false, the business error code is returned.
   *  
   * - If success is true, a null value is returned.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * - If success is false, the business error message is returned.
   * 
   * - If success is true, a null value is returned.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The fixed value 200.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CBC799F0-AS7S-1D30-8A4F-882ED4DD****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the business request is successful.
   * 
   * @example
   * true
   */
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
      data: GenerateResourcePlanWithFlinkConfAsyncResponseBodyData,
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

