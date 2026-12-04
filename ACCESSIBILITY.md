# Accessibility

The homepage declares English, a main landmark, descriptive masthead and primary image alternatives, an H1 and H2, and a footer. The second image retains an empty alternative as adjacent visual illustration. The desktop flex reversal changes visual placement while retaining document order.

| Area | Procedure | Expected result |
| --- | --- | --- |
| Keyboard | Tab through the footer and Shift+Tab back | Every destination is reachable with visible browser focus |
| Screen reader | Navigate by landmark and heading | Main precedes footer and the second heading is level 2 |
| Reflow | Check 320px and desktop at 400% zoom | Readable text without horizontal page scrolling |
| Contrast | Measure gray text, links and focus indicators | Compare with applicable WCAG targets |
| Motion | Enable reduced motion and reload | No animated or scripted interaction plays |
| Images | Disable images and inspect accessible names | Masthead and informative photo remain identifiable |

The [browser checker](scripts/browser-check.mjs) measures image decoding, width and layout. Screen-reader behavior, focus appearance, forced colors and assistive-technology combinations need manual assessment. Review the role of an image whenever its source or adjacent text changes. Include browser, assistive technology, zoom, viewport and reproduction steps in [accessibility reports](SUPPORT.md).
