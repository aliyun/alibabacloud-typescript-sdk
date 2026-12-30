// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveCodeCommonUseLogRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  codeId?: number;
  memo?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  usedAliyunId?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  usedScene?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  usedTime?: string;
  static names(): { [key: string]: string } {
    return {
      codeId: 'codeId',
      memo: 'memo',
      usedAliyunId: 'usedAliyunId',
      usedScene: 'usedScene',
      usedTime: 'usedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeId: 'number',
      memo: 'string',
      usedAliyunId: 'number',
      usedScene: 'string',
      usedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

