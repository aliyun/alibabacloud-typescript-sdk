// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPrometheusMetricsRequest extends $dara.Model {
  /**
   * @remarks
   * The language. Default value: zh. Valid values: zh, en.
   * 
   * @example
   * zh
   */
  aliyunLang?: string;
  /**
   * @remarks
   * The end time, in seconds. Default value: the current time. Limit: endTime - startTime <= 10 minutes.
   * 
   * @example
   * 1737685396
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of records to return. Maximum value: 3000.
   * 
   * @example
   * 10
   * 
   * **if can be null:**
   * true
   */
  maxResults?: number;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfm3gn5i6bigbi
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The start time, in seconds. Default value: 10 minutes before the end time.
   * 
   * @example
   * 1737685096
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      aliyunLang: 'aliyunLang',
      endTime: 'endTime',
      maxResults: 'maxResults',
      resourceGroupId: 'resourceGroupId',
      startTime: 'startTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliyunLang: 'string',
      endTime: 'number',
      maxResults: 'number',
      resourceGroupId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

