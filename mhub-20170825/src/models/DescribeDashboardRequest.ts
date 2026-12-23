// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The AppKey of the application, which uniquely identifies the application.
   * 
   * @example
   * 29201799
   */
  appKey?: string;
  /**
   * @remarks
   * The application type. Valid values:
   * - 1: iOS.
   * - 2: Android.
   * - 8: Mobi web client.
   * - 9: Mobi mobile client.
   * 
   * @example
   * 1
   */
  appType?: number;
  /**
   * @remarks
   * The application version. Default value: the latest version.
   * 
   * @example
   * 4.8
   */
  appVersion?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp accurate to milliseconds.
   * 
   * @example
   * 1681985390256
   */
  endTime?: number;
  /**
   * @remarks
   * An unused field.
   * 
   * @example
   * deprecated
   */
  keyword?: string;
  /**
   * @remarks
   * The sub-query action. This parameter takes effect only when ServiceName is set to apm. Valid sub-queries: query application versions, query performance monitoring overview, and query crash overview.
   * 
   * @example
   * queryAppVersions
   */
  proxyAction?: string;
  /**
   * @remarks
   * The product name.
   * 
   * @example
   * mqc
   */
  serviceName?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp accurate to milliseconds.
   * 
   * @example
   * 1681369984564
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      appKey: 'AppKey',
      appType: 'AppType',
      appVersion: 'AppVersion',
      endTime: 'EndTime',
      keyword: 'Keyword',
      proxyAction: 'ProxyAction',
      serviceName: 'ServiceName',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appKey: 'string',
      appType: 'number',
      appVersion: 'string',
      endTime: 'number',
      keyword: 'string',
      proxyAction: 'string',
      serviceName: 'string',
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

