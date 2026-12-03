// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FetchGitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the fetch operation is successful.
   */
  fetchSuccess?: boolean;
  /**
   * @remarks
   * The latest commit ID of the remote repository.
   * 
   * @example
   * a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8****
   */
  latestCommitId?: string;
  /**
   * @remarks
   * The message of the fetch operation.
   * 
   * @example
   * Current ticket status is EXECUTING, please wait
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the remote repository has updates.
   */
  remoteHasUpdated?: boolean;
  static names(): { [key: string]: string } {
    return {
      fetchSuccess: 'fetchSuccess',
      latestCommitId: 'latestCommitId',
      message: 'message',
      remoteHasUpdated: 'remoteHasUpdated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fetchSuccess: 'boolean',
      latestCommitId: 'string',
      message: 'string',
      remoteHasUpdated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FetchGitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result of the fetch operation.
   */
  data?: FetchGitResponseBodyData;
  /**
   * @remarks
   * The business error code. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. This parameter is not empty when success is false, and is empty when success is true.
   * 
   * @example
   * ""
   */
  errorMessage?: string;
  /**
   * @remarks
   * The business status code, which is always 200. The success field indicates whether the business request is successful.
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
      data: FetchGitResponseBodyData,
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

