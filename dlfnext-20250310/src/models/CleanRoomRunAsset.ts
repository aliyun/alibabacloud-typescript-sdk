// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomRunAsset extends $dara.Model {
  /**
   * @remarks
   * 运行启动时冻结的资产可见范围版本号。
   * 
   * @example
   * 1
   */
  assetVersion?: number;
  /**
   * @remarks
   * 资产引用名称，格式为 <参与方别名>.<资产别名>。
   * 
   * @example
   * partner_a.users
   */
  ref?: string;
  /**
   * @remarks
   * 运行启动时冻结的源托管 Paimon 表快照 ID，确保整次运行读取一致的数据视图。
   * 
   * @example
   * 42
   */
  snapshotId?: number;
  static names(): { [key: string]: string } {
    return {
      assetVersion: 'assetVersion',
      ref: 'ref',
      snapshotId: 'snapshotId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetVersion: 'number',
      ref: 'string',
      snapshotId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

