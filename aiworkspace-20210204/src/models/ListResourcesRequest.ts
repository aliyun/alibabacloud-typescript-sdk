// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the resource group. For more information about how to obtain the name of a resource group, see [ListResources](https://help.aliyun.com/document_detail/449143.html).
   * 
   * @example
   * group
   */
  groupName?: string;
  /**
   * @remarks
   * The collection of label filter conditions, separated by commas. Only resources that meet all these label conditions are returned.
   * 
   * Currently, only resources whose ProductType is set to ACS support filtering by this parameter.
   * 
   * @example
   * system.supported.dsw=true,system.supported.dlc=true
   */
  labels?: string;
  /**
   * @remarks
   * The option. Valid values:
   * 
   * - ListResourceByWorkspace (default): Retrieves the list of resources in a workspace.
   * - ListResource: Retrieves the list of resources of a user.
   * 
   * @example
   * ListResourceByWorkspace
   */
  option?: string;
  /**
   * @remarks
   * The page number of the resources. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page in a paged query. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and will be removed. Use the ResourceType field instead.
   * 
   * @example
   * MaxCompute
   */
  productTypes?: string;
  /**
   * @remarks
   * The collection of quota IDs, separated by commas. Only resources that have all these quota IDs are returned.
   * 
   * 
   * > Currently, only resources whose ResourceTypes is set to ACS support filtering by this parameter.
   * >
   * 
   * @example
   * quota-k******da,quota-cd******w
   */
  quotaIds?: string;
  /**
   * @remarks
   * The name of the resource. The name must meet the following requirements:
   * - The name must be 3 to 28 characters in length.
   * - The name must be unique within the same region.
   * 
   * @example
   * resource
   */
  resourceName?: string;
  /**
   * @remarks
   * The list of resource types. Valid values:
   * 
   * - MaxCompute: MaxCompute resources
   * - ECS: general computing resources
   * - Lingjun: Lingjun AI computing resources
   * - ACS: ACS compute resources
   * - FLINK: Flink resources
   * - SelfManagedAckPro: ACK Pro unified management cluster resources
   * - SelfManagedAckLingjun: ACK Lingjun unified management cluster resources
   * 
   * - SelfManagedASI: ASI unified management cluster resources (third-party cloud)
   * 
   * @example
   * MaxCompute
   */
  resourceTypes?: string;
  /**
   * @remarks
   * Specifies whether to display detailed information. Currently, the detailed information includes the Quotas field. Valid values:
   * - true (default): Displays detailed information.
   * - false: Does not display detailed information.
   * 
   * @example
   * true
   */
  verbose?: boolean;
  /**
   * @remarks
   * The collection of fields to return, separated by commas. Valid values:
   * - Quota
   * - Label
   * - IsDefault
   * 
   * @example
   * Quota,IsDefault
   */
  verboseFields?: string;
  /**
   * @remarks
   * The workspace ID. For more information about how to obtain a workspace ID, see [ListWorkspaces](https://help.aliyun.com/document_detail/449124.html).
   * - If the Option parameter is set to ListResourceByWorkspace, this parameter is required.
   * - If the Option parameter is set to ListResource, you do not need to specify this parameter.
   * 
   * @example
   * 123
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      labels: 'Labels',
      option: 'Option',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      productTypes: 'ProductTypes',
      quotaIds: 'QuotaIds',
      resourceName: 'ResourceName',
      resourceTypes: 'ResourceTypes',
      verbose: 'Verbose',
      verboseFields: 'VerboseFields',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      labels: 'string',
      option: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      productTypes: 'string',
      quotaIds: 'string',
      resourceName: 'string',
      resourceTypes: 'string',
      verbose: 'boolean',
      verboseFields: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

