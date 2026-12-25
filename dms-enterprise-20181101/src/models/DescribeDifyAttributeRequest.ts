// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDifyAttributeRequest extends $dara.Model {
  /**
   * @example
   * abc1-def2-ghi3-jkl4
   */
  appUuid?: string;
  /**
   * @example
   * abc
   */
  clientToken?: string;
  /**
   * @example
   * cn-beijing
   */
  dataRegion?: string;
  /**
   * @example
   * 12345678
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      appUuid: 'AppUuid',
      clientToken: 'ClientToken',
      dataRegion: 'DataRegion',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appUuid: 'string',
      clientToken: 'string',
      dataRegion: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

