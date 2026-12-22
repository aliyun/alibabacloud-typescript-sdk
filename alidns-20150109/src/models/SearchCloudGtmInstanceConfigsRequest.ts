// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchCloudGtmInstanceConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the returned results. Valid values:
   * 
   * - zh-CN: Chinese.
   * 
   * - en-US: English. This is the default value.
   * 
   * @example
   * zh-CN
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The service availability status of the domain name instance. Valid values:
   * 
   * - available: Available. The domain name is **enabled** and its health status is **normal**. The service availability status of the access domain name is **available**.
   * 
   * - unavailable: Unavailable. The domain name is **disabled** or its health status is **exceptional**. The service availability status of the access domain name is **unavailable**.
   * 
   * @example
   * available
   */
  availableStatus?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can customize the token value, but you must ensure that it is unique across different requests. The token can be up to 64 ASCII characters in length.
   * 
   * @example
   * 1ae05db4-10e7-11ef-b126-00163e24****
   */
  clientToken?: string;
  /**
   * @remarks
   * The enablement status of the domain name instance. Valid values:
   * 
   * - enable: The instance is enabled, and the intelligent scheduling policy of the GTM instance takes effect.
   * 
   * - disable: The instance is disabled, and the intelligent scheduling policy of the GTM instance is unavailable.
   * 
   * @example
   * enable
   */
  enableStatus?: string;
  /**
   * @remarks
   * The health status of the domain name instance. Valid values:
   * 
   * - ok: Normal. All address pools referenced by the access domain name are available.
   * 
   * - ok_alert: Warning. Some address pools referenced by the access domain name are unavailable. In this state, available address pools are resolved normally, and unavailable address pools stop being resolved.
   * 
   * - exceptional: Exceptional. All address pools referenced by the access domain name are unavailable. In this case, addresses from the non-empty address pool with the smallest sequence number referenced by the instance are used for fallback resolution to help clients obtain resolution results as much as possible.
   * 
   * @example
   * ok
   */
  healthStatus?: string;
  /**
   * @remarks
   * The instance ID of the Global Traffic Manager (GTM) 3.0.
   * 
   * @example
   * gtm-cn-wwo3a3h****
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging Settings for the number of entries to return on each page in a paged query. Maximum value: **100**. Default value: **20**.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The remark of the domain name instance.
   * 
   * @example
   * test
   */
  remark?: string;
  /**
   * @remarks
   * The GTM access domain name. The format is the host record of the access domain name (the value of the ScheduleHostname parameter) plus the root domain or subdomain (the value of the ScheduleZoneName parameter).
   * 
   * @example
   * www.example.com
   */
  scheduleDomainName?: string;
  /**
   * @remarks
   * The root domain (such as example.com) or subdomain (such as a.example.com) of the GTM access domain name. In most cases, this is a domain name hosted in the authoritative resolution of the Alibaba Cloud DNS parse console under the account to which the GTM instance belongs.
   * 
   * @example
   * example.com
   */
  scheduleZoneName?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      availableStatus: 'AvailableStatus',
      clientToken: 'ClientToken',
      enableStatus: 'EnableStatus',
      healthStatus: 'HealthStatus',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      remark: 'Remark',
      scheduleDomainName: 'ScheduleDomainName',
      scheduleZoneName: 'ScheduleZoneName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      availableStatus: 'string',
      clientToken: 'string',
      enableStatus: 'string',
      healthStatus: 'string',
      instanceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      remark: 'string',
      scheduleDomainName: 'string',
      scheduleZoneName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

