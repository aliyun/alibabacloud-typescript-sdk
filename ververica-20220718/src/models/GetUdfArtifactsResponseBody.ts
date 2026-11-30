// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UdfArtifact } from "./UdfArtifact";


export class GetUdfArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * If success is true, the details of the JAR or Python file containing UDFs that meet the conditions are returned. If success is false, a null value is returned.
   */
  data?: UdfArtifact[];
  /**
   * @remarks
   * - If success is false, a business error code is returned.
   *  
   * - If success is true, a null value is returned.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * - If success is false, a business error message is returned.
   * 
   * - If success is true, a null value is returned.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is uniformly 200. The success parameter indicates whether the business request is successful.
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
      data: { 'type': 'array', 'itemType': UdfArtifact },
      errorCode: 'string',
      errorMessage: 'string',
      httpCode: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

