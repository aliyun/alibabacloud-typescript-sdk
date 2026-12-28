// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The tag category. Valid values: all (all tags), custom (custom tags), and system (system tags). Default value: all.
   * 
   * @example
   * all
   */
  category?: string;
  /**
   * @remarks
   * The maximum number of tag keys to return for this query. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The paging token for the paged query. Leave this parameter empty for the first request. To retrieve the next page, use the nextToken value returned in the previous response and keep the resourceType and category parameters unchanged.
   * 
   * @example
   * EzhdgqfM8RY7YIWqz_QZPmOIrdL3HEFmi7DV-h9EaY6z2P0iR2yRttsAJUpvlLne
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource type for which to query tag keys.
   * 
   * This parameter is required.
   * 
   * @example
   * Workspace
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

