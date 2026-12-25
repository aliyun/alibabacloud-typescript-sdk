// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageCriteriaRequest extends $dara.Model {
  /**
   * @remarks
   * The filter scenario. When set to IMAGE_ASSET, returns the risk level and repository namespace filter options for the image asset list.
   * 
   * @example
   * IMAGE_ASSET
   */
  criteriaScene?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The fuzzy match value entered when querying images.
   * 
   * > This parameter supports fuzzy queries for image IDs, image tags, image instance IDs, image repository names, image repository IDs, image repository namespaces, image regions, image digests, and image repository types.
   * 
   * @example
   * 525
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      criteriaScene: 'CriteriaScene',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteriaScene: 'string',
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

