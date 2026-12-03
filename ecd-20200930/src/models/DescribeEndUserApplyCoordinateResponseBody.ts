// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeEndUserApplyCoordinateResponseBodyDesktopApplyCoordinateModels extends $dara.Model {
  /**
   * @remarks
   * The time when the desktop user requested administrator assistance.
   * 
   * @example
   * 1678794261000
   */
  applyCoordinateTime?: number;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-0q4zkk8c4fn2ivvu9
   */
  desktopId?: string;
  /**
   * @remarks
   * The ID of the end user.
   * 
   * @example
   * Alice
   */
  endUserId?: string;
  static names(): { [key: string]: string } {
    return {
      applyCoordinateTime: 'ApplyCoordinateTime',
      desktopId: 'DesktopId',
      endUserId: 'EndUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyCoordinateTime: 'number',
      desktopId: 'string',
      endUserId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeEndUserApplyCoordinateResponseBodyDesktopGroupApplyCoordinateModels extends $dara.Model {
  /**
   * @remarks
   * The time when the desktop group user requested administrator assistance.
   * 
   * @example
   * 1678794261000
   */
  applyCoordinateTime?: number;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-4gb23xig4bg5smuyd
   */
  desktopId?: string;
  /**
   * @remarks
   * The ID of the end user.
   * 
   * @example
   * Alice
   */
  endUserId?: string;
  static names(): { [key: string]: string } {
    return {
      applyCoordinateTime: 'ApplyCoordinateTime',
      desktopId: 'DesktopId',
      endUserId: 'EndUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyCoordinateTime: 'number',
      desktopId: 'string',
      endUserId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeEndUserApplyCoordinateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of remote assistance requests from desktop users.
   */
  desktopApplyCoordinateModels?: DescribeEndUserApplyCoordinateResponseBodyDesktopApplyCoordinateModels[];
  /**
   * @remarks
   * The list of remote assistance requests from desktop group users.
   */
  desktopGroupApplyCoordinateModels?: DescribeEndUserApplyCoordinateResponseBodyDesktopGroupApplyCoordinateModels[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 062B1439-709A-580E-85DF-CE97A1560565
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      desktopApplyCoordinateModels: 'DesktopApplyCoordinateModels',
      desktopGroupApplyCoordinateModels: 'DesktopGroupApplyCoordinateModels',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desktopApplyCoordinateModels: { 'type': 'array', 'itemType': DescribeEndUserApplyCoordinateResponseBodyDesktopApplyCoordinateModels },
      desktopGroupApplyCoordinateModels: { 'type': 'array', 'itemType': DescribeEndUserApplyCoordinateResponseBodyDesktopGroupApplyCoordinateModels },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.desktopApplyCoordinateModels)) {
      $dara.Model.validateArray(this.desktopApplyCoordinateModels);
    }
    if(Array.isArray(this.desktopGroupApplyCoordinateModels)) {
      $dara.Model.validateArray(this.desktopGroupApplyCoordinateModels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

