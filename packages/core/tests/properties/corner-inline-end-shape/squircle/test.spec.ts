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
        features: ['properties.corner-inline-end-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-inline-end-shape: squircle;
        }
      `,
      line: 2,
      column: 28,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.corner-inline-end-shape.squircle',
        '"squircle" value specified as corner-inline-end-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-end-shape',
      ),
    },
  ],
});
