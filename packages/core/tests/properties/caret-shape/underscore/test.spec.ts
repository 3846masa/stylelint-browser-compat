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
          caret-shape: underscore;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.caret-shape.underscore',
        '"underscore" value specified as caret-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caret-shape',
      ),
    },
  ],
});
