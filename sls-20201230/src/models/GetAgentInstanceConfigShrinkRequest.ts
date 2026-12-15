// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentInstanceConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The process-level configuration ownership.
   * 
   * @example
   * {
   * 	"workspace": "test-workspace",
   * 	"service": "test-service"
   * }
   */
  attributesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      attributesShrink: 'attributes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

