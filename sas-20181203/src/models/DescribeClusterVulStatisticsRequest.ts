// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeClusterVulStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster.
   * > Note: This parameter is actually required. If it is not provided, the API returns error code -101 (HTTP 400) with the error message "illegal parameter, param is clusterId".
   * 
   * @example
   * c471f0f61b9c04f8380556e922cf1****
   */
  clusterId?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The type of vulnerability that you want to query. Valid values:
   * 
   * - **cve**: Linux software vulnerabilities
   * - **app**: application vulnerabilities
   * - **sca**: software composition analysis (SCA) vulnerabilities
   * 
   * @example
   * cve,app,sca
   */
  types?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      types: 'Types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      resourceDirectoryAccountId: 'number',
      types: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

