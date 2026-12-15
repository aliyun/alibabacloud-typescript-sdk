// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebFetchRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the agent.
   * 
   * @example
   * codex
   */
  agentName?: string;
  /**
   * @remarks
   * Specifies whether to return a screenshot of the web page. Default value: false. If you set this parameter to true to obtain a web page screenshot, you can read the screenshot by using ScreenshotBase64.
   * 
   * @example
   * true
   */
  includeScreenshot?: boolean;
  /**
   * @remarks
   * The output format. Valid values:
   * 
   * - **markdown**: Markdown format
   * 
   * - **html**: HTML format
   * 
   * - **text**: plain text format
   * 
   * @example
   * markdown
   */
  outputFormat?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * Reserved. You do not need to specify this parameter.
   * 
   * @example
   * {}
   */
  reserved?: { [key: string]: any };
  /**
   * @remarks
   * The URL of the target web page to fetch.
   * 
   * This parameter is required.
   * 
   * @example
   * https://xxx/projects/spring-boot
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      agentName: 'AgentName',
      includeScreenshot: 'IncludeScreenshot',
      outputFormat: 'OutputFormat',
      regionId: 'RegionId',
      reserved: 'Reserved',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentName: 'string',
      includeScreenshot: 'boolean',
      outputFormat: 'string',
      regionId: 'string',
      reserved: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      url: 'string',
    };
  }

  validate() {
    if(this.reserved) {
      $dara.Model.validateMap(this.reserved);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

