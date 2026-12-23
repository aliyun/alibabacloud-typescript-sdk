// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";
import { HeadPose } from "./HeadPose";


export class Figure extends $dara.Model {
  /**
   * @remarks
   * Age
   * 
   * @example
   * 29
   */
  age?: number;
  /**
   * @remarks
   * AgeSD
   * 
   * @example
   * 5
   */
  ageSD?: number;
  /**
   * @remarks
   * Attractive
   * 
   * @example
   * 0.96
   */
  attractive?: number;
  /**
   * @remarks
   * Beard
   * 
   * @example
   * none
   */
  beard?: string;
  /**
   * @remarks
   * BeardConfidence
   * 
   * @example
   * 1
   */
  beardConfidence?: number;
  /**
   * @remarks
   * Boundary
   */
  boundary?: Boundary;
  /**
   * @remarks
   * Emotion
   * 
   * @example
   * happiness
   */
  emotion?: string;
  /**
   * @remarks
   * EmotionConfidence
   * 
   * @example
   * 0.707845687866210
   */
  emotionConfidence?: number;
  /**
   * @remarks
   * FaceQuality
   * 
   * @example
   * 0.960875928401947
   */
  faceQuality?: number;
  /**
   * @remarks
   * FigureClusterConfidence
   * 
   * @example
   * 1
   */
  figureClusterConfidence?: number;
  /**
   * @remarks
   * FigureClusterId
   * 
   * @example
   * Cluster-dbe72fec-b84c-4ab6-885b-3678e64****
   */
  figureClusterId?: string;
  /**
   * @remarks
   * FigureConfidence
   * 
   * @example
   * 1
   */
  figureConfidence?: number;
  /**
   * @remarks
   * FigureId
   * 
   * @example
   * 868a9e74-cde5-4c7a-9013-28bb984****
   */
  figureId?: string;
  /**
   * @remarks
   * FigureType
   * 
   * @example
   * face
   */
  figureType?: string;
  /**
   * @remarks
   * Gender
   * 
   * @example
   * female
   */
  gender?: string;
  /**
   * @remarks
   * GenderConfidence
   * 
   * @example
   * 1
   */
  genderConfidence?: number;
  /**
   * @remarks
   * Glasses
   * 
   * @example
   * none
   */
  glasses?: string;
  /**
   * @remarks
   * GlassesConfidence
   * 
   * @example
   * 0.8
   */
  glassesConfidence?: number;
  /**
   * @remarks
   * Hat
   * 
   * @example
   * none
   */
  hat?: string;
  /**
   * @remarks
   * HatConfidence
   * 
   * @example
   * 1
   */
  hatConfidence?: number;
  headPose?: HeadPose;
  /**
   * @remarks
   * Mask
   * 
   * @example
   * none
   */
  mask?: string;
  /**
   * @remarks
   * MaskConfidence
   * 
   * @example
   * 1
   */
  maskConfidence?: number;
  /**
   * @remarks
   * Mouth
   * 
   * @example
   * close
   */
  mouth?: string;
  /**
   * @remarks
   * MouthConfidence
   * 
   * @example
   * 1
   */
  mouthConfidence?: number;
  /**
   * @remarks
   * Sharpness
   * 
   * @example
   * 0.7
   */
  sharpness?: number;
  static names(): { [key: string]: string } {
    return {
      age: 'Age',
      ageSD: 'AgeSD',
      attractive: 'Attractive',
      beard: 'Beard',
      beardConfidence: 'BeardConfidence',
      boundary: 'Boundary',
      emotion: 'Emotion',
      emotionConfidence: 'EmotionConfidence',
      faceQuality: 'FaceQuality',
      figureClusterConfidence: 'FigureClusterConfidence',
      figureClusterId: 'FigureClusterId',
      figureConfidence: 'FigureConfidence',
      figureId: 'FigureId',
      figureType: 'FigureType',
      gender: 'Gender',
      genderConfidence: 'GenderConfidence',
      glasses: 'Glasses',
      glassesConfidence: 'GlassesConfidence',
      hat: 'Hat',
      hatConfidence: 'HatConfidence',
      headPose: 'HeadPose',
      mask: 'Mask',
      maskConfidence: 'MaskConfidence',
      mouth: 'Mouth',
      mouthConfidence: 'MouthConfidence',
      sharpness: 'Sharpness',
    };
  }

  static types(): { [key: string]: any } {
    return {
      age: 'number',
      ageSD: 'number',
      attractive: 'number',
      beard: 'string',
      beardConfidence: 'number',
      boundary: Boundary,
      emotion: 'string',
      emotionConfidence: 'number',
      faceQuality: 'number',
      figureClusterConfidence: 'number',
      figureClusterId: 'string',
      figureConfidence: 'number',
      figureId: 'string',
      figureType: 'string',
      gender: 'string',
      genderConfidence: 'number',
      glasses: 'string',
      glassesConfidence: 'number',
      hat: 'string',
      hatConfidence: 'number',
      headPose: HeadPose,
      mask: 'string',
      maskConfidence: 'number',
      mouth: 'string',
      mouthConfidence: 'number',
      sharpness: 'number',
    };
  }

  validate() {
    if(this.boundary && typeof (this.boundary as any).validate === 'function') {
      (this.boundary as any).validate();
    }
    if(this.headPose && typeof (this.headPose as any).validate === 'function') {
      (this.headPose as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

