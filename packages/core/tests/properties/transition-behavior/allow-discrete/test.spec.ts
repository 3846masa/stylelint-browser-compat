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
        features: ['properties.transition-behavior'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-behavior: allow-discrete;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.transition-behavior.allow-discrete',
        '"allow-discrete" value specified as transition-behavior',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior',
      ),
    },
  ],
});
