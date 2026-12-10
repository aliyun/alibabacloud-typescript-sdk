// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListModelProviderTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The Agent platform.
   * 
   * @example
   * ENTERPRISE
   */
  agentPlatform?: string;
  /**
   * @remarks
   * The name of the Agent provider.
   * 
   * This parameter is required.
   * 
   * @example
   * OpenClaw
   */
  agentProvider?: string;
  /**
   * @remarks
   * The business type. Not all business types are supported. Only specific BizType values are supported. Refer to the valid values for details.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  bizType?: number;
  /**
   * @remarks
   * The filter for the model group ID.
   * 
   * @example
   * mt-xxxx
   */
  modelTemplateId?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Entering 0 or 1 returns the same result.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The filter for the model provider name.
   * 
   * @example
   * bailian
   */
  providerName?: string;
  /**
   * @remarks
   * The filter for the model provider template IDs.
   */
  providerTemplateIds?: string[];
  /**
   * @remarks
   * Filters by provider type. Valid values: WuyingPlan, WuyingCredit, Managed, Custom, WuyingPreset, and WuyingRouting. The results match any of the selected types. If this parameter is not specified or is an empty array, no filtering by type is applied. If only WuyingPlan is selected and no filtering by model group or configuration ID is applied, only the latest matching configuration is displayed, and TotalCount is 0 or 1.
   * 
   * @example
   * ["Managed","Custom"]
   */
  providerTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      agentPlatform: 'AgentPlatform',
      agentProvider: 'AgentProvider',
      bizType: 'BizType',
      modelTemplateId: 'ModelTemplateId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      providerName: 'ProviderName',
      providerTemplateIds: 'ProviderTemplateIds',
      providerTypes: 'ProviderTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPlatform: 'string',
      agentProvider: 'string',
      bizType: 'number',
      modelTemplateId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      providerName: 'string',
      providerTemplateIds: { 'type': 'array', 'itemType': 'string' },
      providerTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.providerTemplateIds)) {
      $dara.Model.validateArray(this.providerTemplateIds);
    }
    if(Array.isArray(this.providerTypes)) {
      $dara.Model.validateArray(this.providerTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

