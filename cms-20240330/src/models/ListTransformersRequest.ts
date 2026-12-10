// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTransformersRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order of the returned versions. Valid values:
   * asc: Ascending order. 
   * desc: Descending order.
   * 
   * @example
   * asc
   */
  direction?: string;
  /**
   * @remarks
   * Specifies whether the event transformer is enabled.
   * 
   * @example
   * false
   */
  enable?: boolean;
  /**
   * @remarks
   * The maximum number of results per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * xxxxxxxxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results.
   * 
   * @example
   * id
   */
  orderBy?: string;
  /**
   * @remarks
   * The ID of the event transformer.
   * 
   * @example
   * 1123123123123
   */
  transformerId?: string;
  /**
   * @remarks
   * The name of the event transformer.
   * 
   * @example
   * Test event transformer
   */
  transformerName?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'direction',
      enable: 'enable',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      orderBy: 'orderBy',
      transformerId: 'transformerId',
      transformerName: 'transformerName',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      enable: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      transformerId: 'string',
      transformerName: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

