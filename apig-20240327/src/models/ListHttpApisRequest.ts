// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHttpApisRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cloud-native API gateway.
   * 
   * @example
   * gw-cq2avtllh****
   */
  gatewayId?: string;
  /**
   * @remarks
   * The type of the gateway associated with the HTTP API. Valid values: API (cloud-native API gateway) and AI (AI gateway).
   * 
   * @example
   * API
   */
  gatewayType?: string;
  /**
   * @remarks
   * The search keyword. Fuzzy search by API name and exact search by API ID are supported.
   * 
   * @example
   * test-
   */
  keyword?: string;
  /**
   * @remarks
   * The API name for exact search.
   * 
   * @example
   * login
   */
  name?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 500. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-ahr5uil8raz0rq3b
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The type of the HTTP API. You can specify multiple types separated by commas (,). Valid values:
   * - Http
   * - Rest
   * - Websocket
   * - HttpIngress
   * 
   * @example
   * Http,Rest
   */
  types?: string;
  /**
   * @remarks
   * Specifies whether to return the information of APIs published to the specified environment.
   * 
   * @example
   * true
   */
  withAPIsPublishedToEnvironment?: boolean;
  /**
   * @remarks
   * The consumer authentication policy information under the specified environment ID is included in the information of each API in the response.
   * 
   * @example
   * env-xxx
   * 
   * @deprecated
   */
  withAuthPolicyInEnvironmentId?: string;
  /**
   * @remarks
   * Specifies whether the permission authentication policy is enabled.
   * 
   * @example
   * true
   */
  withAuthPolicyList?: boolean;
  /**
   * @remarks
   * The list of authorization rules for the specified consumer ID is included in the information of each API in the response.
   * 
   * @example
   * cs-xxx
   */
  withConsumerInfoById?: string;
  /**
   * @remarks
   * The environment context.
   * 
   * @example
   * true
   */
  withEnvironmentInfo?: boolean;
  /**
   * @remarks
   * The environment ID.
   * 
   * @example
   * env-ctovu5mm1hksb4q8ln40
   * 
   * @deprecated
   */
  withEnvironmentInfoById?: string;
  /**
   * @remarks
   * Specifies whether to include ingress information.
   * 
   * @example
   * false
   */
  withIngressInfo?: boolean;
  /**
   * @remarks
   * The plugin ID. The plugin release information is retrieved based on this plugin ID.
   * 
   * @example
   * pl-ct9qn3um1hktue8dqol0
   */
  withPluginAttachmentByPluginId?: string;
  /**
   * @remarks
   * Specifies whether to include policy information.
   * 
   * @example
   * false
   */
  withPolicyConfigs?: boolean;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'gatewayId',
      gatewayType: 'gatewayType',
      keyword: 'keyword',
      name: 'name',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      resourceGroupId: 'resourceGroupId',
      types: 'types',
      withAPIsPublishedToEnvironment: 'withAPIsPublishedToEnvironment',
      withAuthPolicyInEnvironmentId: 'withAuthPolicyInEnvironmentId',
      withAuthPolicyList: 'withAuthPolicyList',
      withConsumerInfoById: 'withConsumerInfoById',
      withEnvironmentInfo: 'withEnvironmentInfo',
      withEnvironmentInfoById: 'withEnvironmentInfoById',
      withIngressInfo: 'withIngressInfo',
      withPluginAttachmentByPluginId: 'withPluginAttachmentByPluginId',
      withPolicyConfigs: 'withPolicyConfigs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      gatewayType: 'string',
      keyword: 'string',
      name: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceGroupId: 'string',
      types: 'string',
      withAPIsPublishedToEnvironment: 'boolean',
      withAuthPolicyInEnvironmentId: 'string',
      withAuthPolicyList: 'boolean',
      withConsumerInfoById: 'string',
      withEnvironmentInfo: 'boolean',
      withEnvironmentInfoById: 'string',
      withIngressInfo: 'boolean',
      withPluginAttachmentByPluginId: 'string',
      withPolicyConfigs: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

