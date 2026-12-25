// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotPresetRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the honeypot image.
   * 
   * @example
   * ruoyi
   */
  honeypotImageName?: string;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The unique ID of the honeypot management node.
   * 
   * @example
   * d892b4fe-af0d-4486-ab2a-8a518045****
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the honeypot management node.
   * 
   * @example
   * Node1
   */
  nodeName?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. The default number of entries per page in paging is 20. If the pagesize parameter is empty, 20 entries are returned by default.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The custom name of the honeypot template.
   * 
   * @example
   * mx-rouyi
   */
  presetName?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      honeypotImageName: 'HoneypotImageName',
      lang: 'Lang',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      pageSize: 'PageSize',
      presetName: 'PresetName',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      honeypotImageName: 'string',
      lang: 'string',
      nodeId: 'string',
      nodeName: 'string',
      pageSize: 'number',
      presetName: 'string',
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

