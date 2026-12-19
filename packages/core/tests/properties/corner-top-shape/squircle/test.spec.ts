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
        features: ['properties.corner-top-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-top-shape: squircle;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.corner-top-shape.squircle',
        '"squircle" value specified as corner-top-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-shape',
      ),
    },
  ],
});
