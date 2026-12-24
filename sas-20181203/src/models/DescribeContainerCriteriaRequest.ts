// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerCriteriaRequest extends $dara.Model {
  /**
   * @remarks
   * The search field. Valid values:
   * - **pod**: Pod.
   * - **appName**: Application name.
   * - **clusterId**: Cluster ID.
   * - **namespace**: Namespace.
   * - **image**: Image.
   * - **containerScan**: Container scan.
   * 
   * @example
   * clusterId
   */
  groupField?: string;
  /**
   * @remarks
   * Specifies whether to include connected multi-cloud clusters in the cluster search criteria. If this parameter is set to true, GroupField must be set to clusterId. If this parameter is not specified or is set to false, the original search criteria are used.
   * 
   * @example
   * true
   */
  includeMulticloud?: boolean;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The value of the search field. Fuzzy search is supported for application names, node names, namespaces, cluster names, public IP addresses, pod IP addresses, regions, pods, instance IDs, cluster IDs, and container IDs.
   * 
   * @example
   * cfb41a869c71e4678a97021582dd8a****
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      groupField: 'GroupField',
      includeMulticloud: 'IncludeMulticloud',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupField: 'string',
      includeMulticloud: 'boolean',
      resourceDirectoryAccountId: 'number',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

