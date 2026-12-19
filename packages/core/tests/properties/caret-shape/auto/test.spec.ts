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
        features: ['properties.caret-shape'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          caret-shape: auto;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.caret-shape.auto',
        '"auto" value specified as caret-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-shape',
      ),
    },
  ],
});
