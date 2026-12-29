// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Clip } from "./Clip";


export class Label extends $dara.Model {
  /**
   * @remarks
   * The centrality score of the label, which indicates whether the label represents the main subject in the image. Valid values: 0 to 1. A higher value indicates a higher confidence that the label represents the main subject of the image.
   * 
   * @example
   * 0.877
   */
  centricScore?: number;
  /**
   * @remarks
   * The event clips.
   */
  clips?: Clip[];
  /**
   * @remarks
   * The label alias.
   * 
   * @example
   * Seat
   */
  labelAlias?: string;
  /**
   * @remarks
   * The confidence level of the label. Valid values: 0 (lowest confidence) to 1 (highest confidence).
   * 
   * @example
   * 0.95
   */
  labelConfidence?: number;
  /**
   * @remarks
   * The label level. Valid values: 1, 2, and 3, which indicate the first-level, second-level, and third-level labels, respectively.
   * 
   * @example
   * 2
   */
  labelLevel?: number;
  /**
   * @remarks
   * The label name.
   * 
   * @example
   * Chair
   */
  labelName?: string;
  /**
   * @remarks
   * The language of the label, in BCP 47 format.
   * 
   * @example
   * zh-Hans
   */
  language?: string;
  /**
   * @remarks
   * The parent label name.
   * 
   * @example
   * Furniture
   */
  parentLabelName?: string;
  static names(): { [key: string]: string } {
    return {
      centricScore: 'CentricScore',
      clips: 'Clips',
      labelAlias: 'LabelAlias',
      labelConfidence: 'LabelConfidence',
      labelLevel: 'LabelLevel',
      labelName: 'LabelName',
      language: 'Language',
      parentLabelName: 'ParentLabelName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      centricScore: 'number',
      clips: { 'type': 'array', 'itemType': Clip },
      labelAlias: 'string',
      labelConfidence: 'number',
      labelLevel: 'number',
      labelName: 'string',
      language: 'string',
      parentLabelName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.clips)) {
      $dara.Model.validateArray(this.clips);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

