/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.corner-block-end-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-block-end-shape: squircle;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.corner-block-end-shape.squircle',
        '"squircle" value specified as corner-block-end-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-block-end-shape',
      ),
    },
  ],
});
