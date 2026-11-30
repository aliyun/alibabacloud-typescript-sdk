// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EngineVersionMetadataIndex } from "./EngineVersionMetadataIndex";


export class ListEngineVersionMetadataResponseBody extends $dara.Model {
  /**
   * @remarks
   * - If success is true, the overall information about the DPI engine versions supported by the system is returned.
   * - If success is false, a null value is returned.
   */
  data?: EngineVersionMetadataIndex;
  /**
   * @remarks
   * The business error code. If success is false, the business error code is returned. If success is true, a null value is returned.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. If success is false, the business error message is returned. If success is true, a null value is returned.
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
      data: EngineVersionMetadataIndex,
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

