// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagResourcesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination token used to query the next page. Set this parameter to the NextToken value returned in the previous response.
   * 
   * @example
   * example_next_token
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the region where the resource resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The list of resource IDs used to filter the results.
   */
  resourceIdShrink?: string;
  /**
   * @remarks
   * The resource type. Set the value to Quota for quotas.
   * 
   * This parameter is required.
   * 
   * @example
   * Quota
   */
  resourceType?: string;
  /**
   * @remarks
   * The list of tags used to filter the results. Each tag consists of a key and a value.
   */
  tagShrink?: string;
  static names(): { [key: string]: string } {
    return {
      nextToken: 'NextToken',
      regionId: 'RegionId',
      resourceIdShrink: 'ResourceId',
      resourceType: 'ResourceType',
      tagShrink: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nextToken: 'string',
      regionId: 'string',
      resourceIdShrink: 'string',
      resourceType: 'string',
      tagShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

