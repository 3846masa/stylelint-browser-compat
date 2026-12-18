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
        features: ['properties.corner-end-end-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-end-end-shape: squircle;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.corner-end-end-shape.squircle',
        '"squircle" value specified as corner-end-end-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-end-end-shape',
      ),
    },
  ],
});
