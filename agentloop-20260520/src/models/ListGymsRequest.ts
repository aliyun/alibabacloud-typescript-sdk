// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGymsRequest extends $dara.Model {
  /**
   * @remarks
   * The desired O&M state used for filtering. Valid values: active, draining, and disabled.
   * 
   * @example
   * active
   */
  desiredState?: string;
  /**
   * @remarks
   * The keyword used to match the displayName or gymId. Maximum length: 64 characters.
   * 
   * @example
   * Q&A
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of training gyms to return per page. Valid values: 1 to 100. Default value: 50.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned from the previous request. Omit this parameter for the first request.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The running status used for filtering. The value is case-insensitive. Valid values: pending, online, degraded, and offline.
   * 
   * @example
   * online
   */
  status?: string;
  /**
   * @remarks
   * The type of the training gym used for filtering. Currently, only local_gym is supported.
   * 
   * @example
   * local_gym
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      desiredState: 'desiredState',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      status: 'status',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desiredState: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

