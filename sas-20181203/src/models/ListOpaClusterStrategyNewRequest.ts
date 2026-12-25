// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOpaClusterStrategyNewRequest extends $dara.Model {
  /**
   * @remarks
   * The page number during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of image names.
   */
  imageName?: string[];
  /**
   * @remarks
   * The list of labels.
   */
  label?: string[];
  /**
   * @remarks
   * The number of entries to display on the current page during paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The Policy Name.
   */
  strategyName?: string[];
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      imageName: 'ImageName',
      label: 'Label',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      strategyName: 'StrategyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      imageName: { 'type': 'array', 'itemType': 'string' },
      label: { 'type': 'array', 'itemType': 'string' },
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      strategyName: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.imageName)) {
      $dara.Model.validateArray(this.imageName);
    }
    if(Array.isArray(this.label)) {
      $dara.Model.validateArray(this.label);
    }
    if(Array.isArray(this.strategyName)) {
      $dara.Model.validateArray(this.strategyName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

