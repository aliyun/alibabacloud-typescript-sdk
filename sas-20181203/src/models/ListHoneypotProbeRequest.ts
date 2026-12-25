// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotProbeRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned page. Pages start from page **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the probe.
   * 
   * @example
   * probe-test
   */
  displayName?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned on each page.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The status of the probe. Valid values:
   * - **installed**: installed successfully
   * - **install_failed**: installation failed
   * - **online**: online
   * - **offline**: offline
   * - **unnormal**: service exception
   * - **unprobe**: unauthorized
   * - **uninstalling**: uninstalling
   * - **uninstalled**: uninstalled successfully
   * - **uninstall_failed**: uninstallation failed
   * - **not_exist**: not installed
   * 
   * @example
   * online
   */
  probeStatus?: string;
  /**
   * @remarks
   * The type of the probe. Valid values:
   * 
   * - **host_probe**: host probe
   * - **vpc_black_hole_probe**: VPC blackhole probe
   * 
   * @example
   * host_probe
   */
  probeType?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      displayName: 'DisplayName',
      lang: 'Lang',
      pageSize: 'PageSize',
      probeStatus: 'ProbeStatus',
      probeType: 'ProbeType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      displayName: 'string',
      lang: 'string',
      pageSize: 'number',
      probeStatus: 'string',
      probeType: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

