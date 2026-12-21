// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyP2pDesktopEgressModeRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the cloud desktop.
   * 
   * This parameter is required.
   * 
   * @example
   * ecd-7gghnwdsgst8ysg1m
   */
  desktopId?: string;
  /**
   * @remarks
   * The egress mode for a single P2P desktop. Valid values: DIRECT (direct cloud egress) and BACKFLOW (user backflow).
   * 
   * This parameter is required.
   * 
   * @example
   * DIRECT
   */
  egressMode?: string;
  /**
   * @remarks
   * The region ID of the cloud desktop, such as cn-hangzhou.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      desktopId: 'DesktopId',
      egressMode: 'EgressMode',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desktopId: 'string',
      egressMode: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

