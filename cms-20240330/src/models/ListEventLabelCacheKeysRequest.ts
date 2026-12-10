// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventLabelCacheKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * instanceId
   */
  key?: string;
  /**
   * @remarks
   * The maximum number of results to return per page.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      maxResults: 'maxResults',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      maxResults: 'number',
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

