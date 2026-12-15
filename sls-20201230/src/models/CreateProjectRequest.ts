// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The data redundancy type.
   * - LRS: locally redundant storage.
   * 
   * - ZRS: zone-redundant storage.
   * 
   * @example
   * LRS
   */
  dataRedundancyType?: string;
  /**
   * @remarks
   * The description of the project.
   * 
   * This parameter is required.
   * 
   * @example
   * this is test
   */
  description?: string;
  /**
   * @remarks
   * The project name must be globally unique within an Alibaba Cloud region and cannot be modified after creation. The naming rules are as follows:
   * 
   * - The project name must be globally unique.
   * - The name can contain only lowercase letters, digits, and hyphens (-).
   * - The name must start and end with a lowercase letter or a digit.
   * - The name must be 3 to 63 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * Specifies whether to enable the recycle bin.
   * 
   * @example
   * true
   */
  recycleBinEnabled?: boolean;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aekzf******sxby
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      dataRedundancyType: 'dataRedundancyType',
      description: 'description',
      projectName: 'projectName',
      recycleBinEnabled: 'recycleBinEnabled',
      resourceGroupId: 'resourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRedundancyType: 'string',
      description: 'string',
      projectName: 'string',
      recycleBinEnabled: 'boolean',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

