// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEntityPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the document is deleted.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The cognitive dimension identifier.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * prod-cn-beijing
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      deleted: 'deleted',
      dimension: 'dimension',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleted: 'boolean',
      dimension: 'string',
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

