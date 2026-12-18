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
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-property: content-visibility;
          transition-behavior: allow-discrete;
        }
      `,
      line: 3,
      column: 24,
      endLine: 3,
      endColumn: 38,
      message: messages.rejected(
        'properties.transition-behavior.allow-discrete',
        '"allow-discrete" value specified as transition-behavior',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-property: content-visibility;
          transition-behavior: allow-discrete;
        }
      `,
      line: 3,
      column: 24,
      endLine: 3,
      endColumn: 38,
      message: messages.rejected(
        'properties.transition-behavior.transitionable_content-visibility',
        'transitionable content-visibility',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior',
      ),
    },
  ],
});
